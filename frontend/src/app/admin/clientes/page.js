import AdminNav from "@/components/admin/AdminNav";
import { consultar } from "@/lib/consulta";
import { requerirAdmin } from "@/lib/sesion";
import { formatearFechaCorta } from "@/lib/fechas";

export const metadata = {
  title: "Clientes | Panel administrativo",
  robots: { index: false },
};

export default async function AdminClientesPage() {
  await requerirAdmin("/admin/clientes");

  const [resClientes, resCitas] = await Promise.all([
    consultar("/clients"),
    consultar("/appointments"),
  ]);

  if (
    resClientes.status !== 200 ||
    !resClientes.data?.ok ||
    resCitas.status !== 200 ||
    !resCitas.data?.ok
  ) {
    throw new Error("No se pudieron cargar los clientes.");
  }

  const clientes = resClientes.data.datos;

  // Cantidad de citas (sin contar canceladas) por cliente
  const citasPorCliente = new Map();
  for (const cita of resCitas.data.datos) {
    if (cita.estado === "cancelada") continue;
    citasPorCliente.set(cita.usuario_id, (citasPorCliente.get(cita.usuario_id) ?? 0) + 1);
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <AdminNav />

        <h1 className="font-titulo text-4xl font-semibold text-marron">Clientes</h1>
        <p className="mt-1 text-sm text-marron-suave">
          {clientes.length} {clientes.length === 1 ? "cliente registrado" : "clientes registrados"}
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-beige-medio bg-crema">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-beige text-marron-suave">
              <tr>
                <th className="px-4 py-3 font-medium">Nombre</th>
                <th className="px-4 py-3 font-medium">Correo</th>
                <th className="px-4 py-3 font-medium">Teléfono</th>
                <th className="px-4 py-3 font-medium">Registro</th>
                <th className="px-4 py-3 text-right font-medium">Citas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige-medio">
              {clientes.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-marron-suave">
                    Aún no hay clientes registrados.
                  </td>
                </tr>
              )}
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td className="px-4 py-3 font-medium text-marron">
                    {cliente.nombre} {cliente.apellido}
                  </td>
                  <td className="px-4 py-3 text-marron-suave">{cliente.correo}</td>
                  <td className="px-4 py-3 text-marron-suave">{cliente.telefono || "—"}</td>
                  <td className="px-4 py-3 text-marron-suave">
                    {formatearFechaCorta(String(cliente.fecha_registro).slice(0, 10))}
                  </td>
                  <td className="px-4 py-3 text-right text-marron">
                    {citasPorCliente.get(cliente.id) ?? 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}