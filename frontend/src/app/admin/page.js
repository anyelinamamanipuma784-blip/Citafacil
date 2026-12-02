import AdminNav from "@/components/admin/AdminNav";
import StatCard from "@/components/admin/StatCard";
import { consultar } from "@/lib/consulta";
import { requerirAdmin } from "@/lib/sesion";
import { hoyLima } from "@/lib/fechas";
import { formatearPrecio } from "@/lib/formato";

export const metadata = {
  title: "Panel administrativo | Maison Dorée",
  robots: { index: false },
};

export default async function AdminPage() {
  const admin = await requerirAdmin();

  const [resCitas, resClientes] = await Promise.all([
    consultar("/appointments"),
    consultar("/clients"),
  ]);

  if (
    resCitas.status !== 200 ||
    !resCitas.data?.ok ||
    resClientes.status !== 200 ||
    !resClientes.data?.ok
  ) {
    throw new Error("No se pudo cargar el resumen.");
  }

  const citas = resCitas.data.datos;
  const clientes = resClientes.data.datos;
  const hoy = hoyLima();

  const contar = (estado) => citas.filter((c) => c.estado === estado).length;
  const citasHoy = citas.filter(
    (c) => c.fecha === hoy && c.estado !== "cancelada"
  ).length;
  const ingresos = citas
    .filter((c) => c.estado === "completada")
    .reduce((total, c) => total + c.precio, 0);

  // Servicios más solicitados (sin contar las canceladas)
  const porServicio = new Map();
  for (const cita of citas) {
    if (cita.estado === "cancelada") continue;
    porServicio.set(cita.servicio, (porServicio.get(cita.servicio) ?? 0) + 1);
  }
  const top = [...porServicio.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maximo = top.length > 0 ? top[0][1] : 1;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <AdminNav />

        <h1 className="font-titulo text-4xl font-semibold text-marron">
          Hola, {admin.nombre}
        </h1>
        <p className="mt-1 text-sm text-marron-suave">
          Resumen general de Maison Dorée.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard titulo="Total de reservas" valor={citas.length} href="/admin/citas" />
          <StatCard
            titulo="Pendientes"
            valor={contar("pendiente")}
            href="/admin/citas?estado=pendiente"
          />
          <StatCard
            titulo="Confirmadas"
            valor={contar("confirmada")}
            href="/admin/citas?estado=confirmada"
          />
          <StatCard
            titulo="Citas de hoy"
            valor={citasHoy}
            href={`/admin/citas?fecha=${hoy}`}
          />
          <StatCard titulo="Clientes registrados" valor={clientes.length} />
          <StatCard
            titulo="Ingresos estimados (citas completadas)"
            valor={formatearPrecio(ingresos)}
          />
        </div>

        <section className="mt-8 rounded-2xl border border-beige-medio bg-crema p-6">
          <h2 className="font-titulo text-2xl font-semibold text-marron">
            Servicios más solicitados
          </h2>

          {top.length === 0 ? (
            <p className="mt-4 text-sm text-marron-suave">Aún no hay reservas.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {top.map(([nombre, cantidad]) => (
                <li key={nombre}>
                  <div className="flex justify-between text-sm">
                    <span className="text-marron">{nombre}</span>
                    <span className="text-marron-suave">
                      {cantidad} {cantidad === 1 ? "reserva" : "reservas"}
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-beige">
                    <div
                      className="h-full rounded-full bg-dorado"
                      style={{ width: `${(cantidad / maximo) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}