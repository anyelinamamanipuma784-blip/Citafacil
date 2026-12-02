"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ENLACES = [
  { href: "/admin", texto: "Resumen" },
  { href: "/admin/citas", texto: "Citas" },
  { href: "/admin/servicios", texto: "Servicios" },
  { href: "/admin/empleados", texto: "Empleados" },
  { href: "/admin/horarios", texto: "Horarios" },
  { href: "/admin/clientes", texto: "Clientes" },
  { href: "/admin/configuracion", texto: "Configuración" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Panel administrativo" className="mb-8 flex flex-wrap gap-2">
      {ENLACES.map((enlace) => {
        const activo = pathname === enlace.href;
        return (
          <Link
            key={enlace.href}
            href={enlace.href}
            aria-current={activo ? "page" : undefined}
            className={`rounded-full border px-5 py-2 text-sm transition-colors ${
              activo
                ? "border-dorado bg-dorado text-marron"
                : "border-beige-medio bg-crema text-marron-suave hover:border-dorado hover:text-marron"
            }`}
          >
            {enlace.texto}
          </Link>
        );
      })}
    </nav>
  );
}