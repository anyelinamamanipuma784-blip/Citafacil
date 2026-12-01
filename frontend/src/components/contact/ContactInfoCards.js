import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { enlaceMapa, enlaceTelefono } from "@/lib/contacto";

export default function ContactInfoCards({ config }) {
  const tarjetas = [
    {
      icono: Phone,
      titulo: "Teléfono",
      texto: config.telefono,
      href: enlaceTelefono(config.telefono),
    },
    {
      icono: Mail,
      titulo: "Correo",
      texto: config.correo,
      href: `mailto:${config.correo}`,
    },
    {
      icono: MapPin,
      titulo: "Dirección",
      texto: config.direccion,
      href: enlaceMapa(config.direccion),
      externo: true,
    },
    {
      icono: Clock,
      titulo: "Horario de atención",
      texto: config.horario_atencion,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tarjetas.map((tarjeta) => {
        const Icono = tarjeta.icono;
        const contenido = (
          <>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige text-dorado-oscuro">
              <Icono size={22} aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-titulo text-2xl font-semibold text-marron">
              {tarjeta.titulo}
            </h2>
            <p className="mt-1 break-words text-sm text-marron-suave">
              {tarjeta.texto}
            </p>
          </>
        );

        const clases =
          "revelar block rounded-2xl border border-beige-medio bg-crema p-6";

        return tarjeta.href ? (
          <a
            key={tarjeta.titulo}
            href={tarjeta.href}
            {...(tarjeta.externo && {
              target: "_blank",
              rel: "noopener noreferrer",
            })}
            className={`${clases} transition hover:-translate-y-1 hover:shadow-md`}
          >
            {contenido}
          </a>
        ) : (
          <div key={tarjeta.titulo} className={clases}>
            {contenido}
          </div>
        );
      })}
    </div>
  );
}