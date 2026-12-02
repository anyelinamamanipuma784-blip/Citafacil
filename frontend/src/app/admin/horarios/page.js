import AdminNav from "@/components/admin/AdminNav";
import HorariosAdmin from "@/components/admin/HorariosAdmin";
import { consultar } from "@/lib/consulta";
import { requerirAdmin } from "@/lib/sesion";

export const metadata = {
  title: "Horarios | Panel administrativo",
  robots: { index: false },
};

export default async function AdminHorariosPage() {
  await requerirAdmin("/admin/horarios");

  const [resEmpleados, resHorarios] = await Promise.all([
    consultar("/employees?incluirInactivos=true"),
    consultar("/schedules"),
  ]);

  if (
    resEmpleados.status !== 200 ||
    !resEmpleados.data?.ok ||
    resHorarios.status !== 200 ||
    !resHorarios.data?.ok
  ) {
    throw new Error("No se pudieron cargar los horarios.");
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <AdminNav />
        <HorariosAdmin
          empleados={resEmpleados.data.datos}
          inicialesHorarios={resHorarios.data.datos}
        />
      </div>
    </main>
  );
}