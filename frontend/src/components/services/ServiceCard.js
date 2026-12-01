import Link from "next/link";
import { Clock } from "lucide-react";
import Button from "@/components/ui/Button";
import ServiceImage from "./ServiceImage";
import { formatearDuracion, formatearPrecio } from "@/lib/formato";

export default function ServiceCard({ servicio, titulo: Titulo = "h2" }) {
  const detalle = `/servicios/${servicio.id}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-beige-medio bg-crema shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <Link
        href={detalle}
        aria-label={`Ver detalle de ${servicio.nombre}`}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <ServiceImage
          src={servicio.imagen}
          alt={servicio.nombre}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-crema/90 px-3 py-1 text-xs font-medium text-marron-suave">
          {servicio.categoria}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Titulo className="font-titulo text-2xl font-semibold text-marron">
          <Link href={detalle} className="hover:text-dorado-oscuro">
            {servicio.nombre}
          </Link>
        </Titulo>

        <p className="mt-2 line-clamp-2 text-sm text-marron-suave">
          {servicio.descripcion}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="inline-flex items-center gap-1.5 text-marron-suave">
            <Clock size={16} aria-hidden="true" />
            {formatearDuracion(servicio.duracion)}
          </span>
          <span className="font-semibold text-marron">
            {formatearPrecio(servicio.precio)}
          </span>
        </div>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <Button href={detalle} variante="secundario" className="flex-1 py-2">
            Ver detalle
          </Button>
          <Button
            href={`/reservar?servicio=${servicio.id}`}
            className="flex-1 py-2"
          >
            Reservar
          </Button>
        </div>
      </div>
    </article>
  );
}