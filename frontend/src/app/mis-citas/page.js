import Button from "@/components/ui/Button";
import MisCitas from "@/components/appointments/MisCitas";
import { consultar } from "@/lib/consulta";
import { requerirSesion } from "@/lib/sesion";
import { hoyLima } from "@/lib/fechas";

export const metadata = {
  title: "Mis citas | Maison Dorée",
  robots: { index: false },
};

export default async function MisCitasPage() {
  const usuario = await requerirSesion("/mis-citas");

  const { status, data } = await consultar("/appointments/mine");
  if (status !== 200 || !data?.ok) {
    throw new Error("No se pudieron cargar tus citas.");
  }

  const hoy = hoyLima();
  const citas = data.datos;

  // Próximas: activas y de hoy en adelante, la más cercana primero
  const proximas = citas
    .filter(
      (c) =>
        (c.estado === "pendiente" || c.estado === "confirmada") && c.fecha >= hoy
    )
    .sort((a, b) =>
      `${a.fecha} ${a.hora_inicio}`.localeCompare(`${b.fecha} ${b.hora_inicio}`)
    );
  const historial = citas.filter((c) => !proximas.includes(c));

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-titulo text-5xl font-semibold text-marron">
              Mis citas
            </h1>
            <p className="mt-1 text-sm text-marron-suave">
              Hola, {usuario.nombre}.
            </p>
          </div>
          <Button href="/reservar">Nueva reserva</Button>
        </div>

        <MisCitas proximas={proximas} historial={historial} />
      </div>
    </main>
  );
}