import ReservaWizard from "@/components/booking/ReservaWizard";
import { llamarBackend } from "@/lib/backend";
import { requerirSesion } from "@/lib/sesion";

export const metadata = {
  title: "Reservar cita | Maison Dorée",
  robots: { index: false },
};

export default async function ReservarPage({ searchParams }) {
  const { servicio } = await searchParams;

  // Si venía de una tarjeta de servicio, conservamos esa elección tras el login
  const destino =
    typeof servicio === "string"
      ? `/reservar?servicio=${encodeURIComponent(servicio)}`
      : "/reservar";
  await requerirSesion(destino);

  const [resServicios, resEmpleados] = await Promise.all([
    llamarBackend("/services"),
    llamarBackend("/employees"),
  ]);

  if (
    resServicios.status !== 200 ||
    !resServicios.data?.ok ||
    resEmpleados.status !== 200 ||
    !resEmpleados.data?.ok
  ) {
    throw new Error("No se pudo cargar la información para reservar.");
  }

  const numero = Number(servicio);
  const servicioInicial = Number.isInteger(numero) ? numero : null;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-center font-titulo text-5xl font-semibold text-marron">
          Reserva tu cita
        </h1>
        <ReservaWizard
          servicios={resServicios.data.datos}
          empleados={resEmpleados.data.datos}
          servicioInicial={servicioInicial}
        />
      </div>
    </main>
  );
}