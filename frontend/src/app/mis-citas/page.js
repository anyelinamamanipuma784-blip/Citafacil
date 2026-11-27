import { requerirSesion } from "@/lib/sesion";

export const metadata = {
  title: "Mis citas | Maison Dorée",
  robots: { index: false },
};

export default async function MisCitasPage() {
  const usuario = await requerirSesion("/mis-citas");

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl border border-beige-medio bg-crema p-8 shadow-sm">
        <h1 className="font-titulo text-4xl font-semibold text-marron">
          Mis citas
        </h1>
        <p className="mt-4 text-marron-suave">
          Hola, {usuario.nombre}. Aquí verás tus próximas citas y tu historial
          cuando construyamos el sistema de reservas.
        </p>
      </div>
    </main>
  );
}