import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { obtenerConfiguracion } from "@/services/configuracion";
import { enlaceTelefono } from "@/lib/contacto";

const ENLACES = [
  { href: "/", texto: "Inicio" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/servicios", texto: "Servicios" },
  { href: "/contacto", texto: "Contacto" },
  { href: "/reservar", texto: "Reservar cita" },
];

export default async function Footer() {
  // Si el backend falla, el pie de página no debe romper toda la web
  let config = null;
  try {
    config = await obtenerConfiguracion();
  } catch {
    config = null;
  }

  const anio = new Date().getFullYear();

  return (
    <footer className="bg-marron text-crema">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-titulo text-3xl font-semibold">
            Maison <span className="text-dorado">Dorée</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-crema/70">
            Belleza y cuidado personal. Reserva tu cita en línea cuando
            quieras.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <p className="text-sm font-medium text-dorado">Explora</p>
          <ul className="mt-3 space-y-2 text-sm text-crema/80">
            {ENLACES.map((enlace) => (
              <li key={enlace.href}>
                <Link
                  href={enlace.href}
                  className="transition-colors hover:text-dorado"
                >
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {config && (
          <div>
            <p className="text-sm font-medium text-dorado">Contacto</p>
            <ul className="mt-3 space-y-3 text-sm text-crema/80">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                {config.direccion}
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={enlaceTelefono(config.telefono)}
                  className="hover:text-dorado"
                >
                  {config.telefono}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <a href={`mailto:${config.correo}`} className="hover:text-dorado">
                  {config.correo}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                {config.horario_atencion}
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-crema/10 px-4 py-4 text-center text-xs text-crema/60">
        © {anio} {config?.nombre_salon ?? "Maison Dorée"}. Proyecto académico.
      </div>
    </footer>
  );
}