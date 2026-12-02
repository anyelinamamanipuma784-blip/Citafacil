import AdminNav from "@/components/admin/AdminNav";
import EmpleadosAdmin from "@/components/admin/EmpleadosAdmin";
import { consultar } from "@/lib/consulta";
import { requerirAdmin } from "@/lib/sesion";

export const metadata = {
  title: "Empleados | Panel administrativo",
  robots: { index: false },
};

export default async function AdminEmpleadosPage() {
  await requerirAdmin("/admin/empleados");

  const { status, data } = await consultar("/employees?incluirInactivos=true");
  if (status !== 200 || !data?.ok) {
    throw new Error("No se pudieron cargar los empleados.");
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <AdminNav />
        <EmpleadosAdmin iniciales={data.datos} />
      </div>
    </main>
  );
}