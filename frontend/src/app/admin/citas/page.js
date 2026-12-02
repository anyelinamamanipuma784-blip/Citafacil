import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import AdminNav from "@/components/admin/AdminNav";
import CitasAdmin from "@/components/admin/CitasAdmin";
import { consultar } from "@/lib/consulta";
import { requerirAdmin } from "@/lib/sesion";
import { hoyLima } from "@/lib/fechas";
import Link from "next/link";

export const metadata = {
  title: "Citas | Panel administrativo",
  robots: { index: false },
};

const ESTADOS = [
  ["pendiente", "Pendiente"],
  ["confirmada", "Confirmada"],
  ["cancelada", "Cancelada"],
  ["completada", "Completada"],
];

export default async function AdminCitasPage({ searchParams }) {
  await requerirAdmin("/admin/citas");

  const { fecha: fechaParam, estado: estadoParam } = await searchParams;

  const fecha =
    typeof fechaParam === "string" && /^\d{4}-\d{2}-\d{2}$/.test(fechaParam)
      ? fechaParam
      : "";
  const estado = ESTADOS.some(([valor]) => valor === estadoParam)
    ? estadoParam
    : "";

  const consulta = new URLSearchParams();
  if (fecha) consulta.set("fecha", fecha);
  if (estado) consulta.set("estado", estado);
  const texto = consulta.toString();

  const { status, data } = await consultar(
    `/appointments${texto ? `?${texto}` : ""}`
  );

  const filtroInvalido = status === 400;
  if (!filtroInvalido && (status !== 200 || !data?.ok)) {
    throw new Error("No se pudieron cargar las citas.");
  }
  const citas = filtroInvalido ? [] : data.datos;

  const hoy = hoyLima();
  const hayFiltros = Boolean(fecha || estado);

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <AdminNav />

        <h1 className="font-titulo text-4xl font-semibold text-marron">Citas</h1>

        {/* Filtros: es un formulario normal; la página se recarga con los datos filtrados */}
        <form
          action="/admin/citas"
          method="get"
          className="mt-6 flex flex-wrap items-end gap-4 rounded-2xl border border-beige-medio bg-crema p-4"
        >
          <div>
            <label htmlFor="filtro-fecha" className="mb-1.5 block text-sm font-medium text-marron">
              Fecha
            </label>
            <input
              id="filtro-fecha"
              type="date"
              name="fecha"
              defaultValue={fecha}
              className="rounded-xl border border-beige-medio bg-crema px-4 py-2.5 text-marron focus:outline-none focus:ring-2 focus:ring-dorado"
            />
          </div>

          <div>
            <label htmlFor="filtro-estado" className="mb-1.5 block text-sm font-medium text-marron">
              Estado
            </label>
            <select
              id="filtro-estado"
              name="estado"
              defaultValue={estado}
              className="rounded-xl border border-beige-medio bg-crema px-4 py-2.5 text-marron focus:outline-none focus:ring-2 focus:ring-dorado"
            >
              <option value="">Todos</option>
              {ESTADOS.map(([valor, etiqueta]) => (
                <option key={valor} value={valor}>
                  {etiqueta}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" className="py-2.5">
            Filtrar
          </Button>
          {hayFiltros && (
            <Button href="/admin/citas" variante="secundario" className="py-2.5">
              Limpiar
            </Button>
          )}
        </form>

        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="text-marron-suave">Atajos:</span>
          <Link
            href={`/admin/citas?fecha=${hoy}`}
            className="text-dorado-oscuro hover:underline"
          >
            Hoy
          </Link>
          <Link
            href="/admin/citas?estado=pendiente"
            className="text-dorado-oscuro hover:underline"
          >
            Pendientes
          </Link>
          <Link
            href="/admin/citas?estado=confirmada"
            className="text-dorado-oscuro hover:underline"
          >
            Confirmadas
          </Link>
        </div>

        {filtroInvalido && (
          <div className="mt-4">
            <Alert>La fecha del filtro no es válida.</Alert>
          </div>
        )}

        <div className="mt-4">
          <CitasAdmin citas={citas} />
        </div>
      </div>
    </main>
  );
}