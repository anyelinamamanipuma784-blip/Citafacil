import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/services/ServiceCard";
import ServiceImage from "@/components/services/ServiceImage";
import { obtenerServicio, obtenerServicios } from "@/services/servicios";
import { formatearDuracion, formatearPrecio } from "@/lib/formato";

// Convierte el id de la URL; devuelve null si no es un entero positivo
async function cargarServicio(idTexto) {
  const id = Number(idTexto);
  if (!Number.isInteger(id) || id <= 0) return null;
  return obtenerServicio(id);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const servicio = await cargarServicio(id);

  if (!servicio) {
    return { title: "Servicio no encontrado | Maison Dorée" };
  }

  return {
    title: `${servicio.nombre} | Maison Dorée`,
    description:
      servicio.descripcion || `${servicio.nombre} en Maison Dorée. Reserva tu cita en línea.`,
  };
}

export default async function ServicioDetallePage({ params }) {
  const { id } = await params;
  const servicio = await cargarServicio(id);

  if (!servicio) notFound();

  const mismaCategoria = await obtenerServicios(servicio.categoria);
  const relacionados = mismaCategoria
    .filter((otro) => otro.id !== servicio.id)
    .slice(0, 3);

  return (
    <main className="bg-crema">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <Link
          href="/servicios"
          className="inline-flex items-center gap-2 text-sm text-marron-suave transition-colors hover:text-marron"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Todos los servicios
        </Link>

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-beige-medio">
            <ServiceImage
              src={servicio.imagen}
              alt={servicio.nombre}
              sizes="(min-width: 768px) 50vw, 100vw"
              priority
            />
          </div>

          <div className="flex flex-col">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-beige px-3 py-1 text-xs font-medium text-marron-suave">
              <Tag size={14} aria-hidden="true" />
              {servicio.categoria}
            </span>

            <h1 className="mt-4 font-titulo text-5xl font-semibold text-marron">
              {servicio.nombre}
            </h1>

            <p className="mt-4 leading-relaxed text-marron-suave">
              {servicio.descripcion ||
                "Consulta con nuestro equipo para conocer más detalles de este servicio."}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-beige-medio bg-beige p-4">
                <dt className="flex items-center gap-1.5 text-xs text-marron-suave">
                  <Clock size={14} aria-hidden="true" />
                  Duración
                </dt>
                <dd className="mt-1 text-xl font-semibold text-marron">
                  {formatearDuracion(servicio.duracion)}
                </dd>
              </div>
              <div className="rounded-2xl border border-beige-medio bg-beige p-4">
                <dt className="text-xs text-marron-suave">Precio</dt>
                <dd className="mt-1 text-xl font-semibold text-marron">
                  {formatearPrecio(servicio.precio)}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/reservar?servicio=${servicio.id}`}>
                Reservar este servicio
              </Button>
              <Button href="/servicios" variante="secundario">
                Ver otros servicios
              </Button>
            </div>
          </div>
        </div>

        {relacionados.length > 0 && (
          <section className="mt-16">
            <h2 className="font-titulo text-3xl font-semibold text-marron">
              También te puede interesar
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((otro) => (
                <ServiceCard key={otro.id} servicio={otro} titulo="h3" />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}