import AdminNav from "@/components/admin/AdminNav";
import ServiciosAdmin from "@/components/admin/ServiciosAdmin";
import { llamarBackend } from "@/lib/backend";
import { obtenerTokenSesion, requerirAdmin } from "@/lib/sesion";

export const metadata = {
  title: "Servicios | Panel administrativo",
  robots: { index: false },
};

export default async function AdminServiciosPage() {
  await requerirAdmin("/admin/servicios");

  const token = await obtenerTokenSesion();
  const { status, data } = await llamarBackend("/services?incluirInactivos=true", {
    token,
  });

  if (status !== 200 || !data?.ok) {
    throw new Error("No se pudieron cargar los servicios.");
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <AdminNav />
        <ServiciosAdmin iniciales={data.datos} />
      </div>
    </main>
  );
}