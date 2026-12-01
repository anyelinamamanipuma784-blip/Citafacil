import { Clock, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import { enlaceTelefono } from "@/lib/contacto";

export default function LocationPreview({ config }) {
  if (!config) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="revelar rounded-2xl border border-beige-medio bg-beige p-8 md:p-12">
        <h2 className="font-titulo text-4xl font-semibold text-marron">
          Visítanos
        </h2>

        <ul className="mt-6 grid gap-5 text-marron md:grid-cols-3">
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 shrink-0 text-dorado-oscuro" size={20} aria-hidden="true" />
            <span>{config.direccion}</span>
          </li>
          <li className="flex items-start gap-3">
            <Phone className="mt-0.5 shrink-0 text-dorado-oscuro" size={20} aria-hidden="true" />
            <a href={enlaceTelefono(config.telefono)} className="hover:text-dorado-oscuro">
              {config.telefono}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Clock className="mt-0.5 shrink-0 text-dorado-oscuro" size={20} aria-hidden="true" />
            <span>{config.horario_atencion}</span>
          </li>
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/reservar">Reservar cita</Button>
          <Button href="/contacto" variante="secundario">
            Cómo llegar
          </Button>
        </div>
      </div>
    </section>
  );
}