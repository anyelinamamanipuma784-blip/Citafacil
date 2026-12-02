import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import EstadoBadge from "@/components/appointments/EstadoBadge";
import { consultar } from "@/lib/consulta";
import { requerirSesion } from "@/lib/sesion";
import { formatearFecha } from "@/lib/fechas";
import { formatearDuracion, formatearPrecio } from "@/lib/formato";

export const metadata = {
  title: "Reserva registrada | Maison Dorée",
  robots: { index: false },
};

export default async function ConfirmacionPage({ params }) {
  const { id } = await params;
  const idNumero = Number(id);
  if (!Number.isInteger(idNumero) || idNumero <= 0) notFound();

  await requerirSesion(`/reservar/confirmacion/${idNumero}`);

  const { status, data } = await consultar(`/appointments/${idNumero}`);
  if (status === 404) notFound();
  if (status !== 200 || !data?.ok) {
    throw new Error("No se pudo cargar la reserva.");
  }

  const cita = data.datos;

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl border border-beige-medio bg-crema p-8 shadow-sm">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-dorado text-marron">
            <Check size={28} aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-titulo text-4xl font-semibold text-marron">
            ¡Reserva registrada!
          </h1>
          <p className="mt-2 text-sm text-marron-suave">
            Tu cita está pendiente de confirmación por parte del salón.
          </p>
        </div>

        <dl className="mt-8 divide-y divide-beige-medio rounded-2xl border border-beige-medio">
          {[
            ["N.º de reserva", `#${cita.id}`],
            ["Servicio", cita.servicio],
            ["Profesional", cita.empleado],
            ["Fecha", formatearFecha(cita.fecha)],
            ["Hora", `${cita.hora_inicio} – ${cita.hora_fin}`],
            ["Duración", formatearDuracion(cita.duracion)],
            ["Precio", formatearPrecio(cita.precio)],
          ].map(([etiqueta, valor]) => (
            <div key={etiqueta} className="flex justify-between gap-4 px-4 py-3">
              <dt className="text-sm text-marron-suave">{etiqueta}</dt>
              <dd className="text-right text-sm font-medium text-marron first-letter:uppercase">
                {valor}
              </dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <dt className="text-sm text-marron-suave">Estado</dt>
            <dd>
              <EstadoBadge estado={cita.estado} />
            </dd>
          </div>
          {cita.observaciones && (
            <div className="px-4 py-3">
              <dt className="text-sm text-marron-suave">Observaciones</dt>
              <dd className="mt-1 text-sm text-marron">{cita.observaciones}</dd>
            </div>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/mis-citas">Ver mis citas</Button>
          <Button href="/" variante="secundario">
            Volver al inicio
          </Button>
        </div>
      </div>
    </main>
  );
}