import Button from "@/components/ui/Button";
import { requerirAdmin } from "@/lib/sesion";

export const metadata = {
  title: "Panel administrativo | Maison Dorée",
  robots: { index: false },
};

export default async function AdminPage() {
  const admin = await requerirAdmin();

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-12">
      <div className="mx-auto max-w-3xl rounded-2xl border border-beige-medio bg-crema p-8 shadow-sm">
        <h1 className="font-titulo text-4xl font-semibold text-marron">
          Panel administrativo
        </h1>
        <p className="mt-4 text-marron-suave">
          Bienvenida, {admin.nombre}. Aquí irán el dashboard, las citas, los
          empleados y los clientes.
        </p>
        <Button href="/admin/servicios" className="mt-6">
          Gestionar servicios
        </Button>
      </div>
    </main>
  );
}