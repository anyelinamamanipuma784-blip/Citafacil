import AdminNav from "@/components/admin/AdminNav";
import ConfiguracionForm from "@/components/admin/ConfiguracionForm";
import { consultar } from "@/lib/consulta";
import { requerirAdmin } from "@/lib/sesion";

export const metadata = {
  title: "Configuración | Panel administrativo",
  robots: { index: false },
};

export default async function AdminConfiguracionPage() {
  await requerirAdmin("/admin/configuracion");

  const { status, data } = await consultar("/settings");
  if (status !== 200 || !data?.ok) {
    throw new Error("No se pudo cargar la configuración.");
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <AdminNav />
        <h1 className="font-titulo text-4xl font-semibold text-marron">Configuración</h1>
        <p className="mt-1 text-sm text-marron-suave">
          Datos del salón que se muestran en todo el sitio.
        </p>
        <ConfiguracionForm inicial={data.datos} />
      </div>
    </main>
  );
}