"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

const ENLACES = [
  { href: "/", texto: "Inicio" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/servicios", texto: "Servicios" },
  { href: "/contacto", texto: "Contacto" },
];

export default function Navbar() {
  const router = useRouter();
  const { usuario, cargando, logout } = useAuth();
  const [abierto, setAbierto] = useState(false);

  const enlacesSesion = usuario
    ? [
        { href: "/mis-citas", texto: "Mis citas" },
        ...(usuario.rol === "administrador"
          ? [{ href: "/admin", texto: "Panel" }]
          : []),
        { href: "/perfil", texto: "Perfil" },
      ]
    : [];

  const todosLosEnlaces = [...ENLACES, ...enlacesSesion];

  const cerrarMenu = () => setAbierto(false);

  const cerrarSesion = async () => {
    await logout();
    cerrarMenu();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-beige-medio bg-crema/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          onClick={cerrarMenu}
          className="font-titulo text-2xl font-semibold text-marron"
        >
          Maison <span className="text-dorado">Dorée</span>
        </Link>

        {/* Escritorio */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Principal">
          {todosLosEnlaces.map((enlace) => (
            <Link
              key={enlace.href}
              href={enlace.href}
              className="text-sm text-marron-suave transition-colors hover:text-marron"
            >
              {enlace.texto}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!cargando &&
            (usuario ? (
              <>
                <span className="text-sm text-marron-suave">
                  Hola, {usuario.nombre}
                </span>
                <Button variante="texto" onClick={cerrarSesion}>
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <Button href="/login" variante="texto">
                Iniciar sesión
              </Button>
            ))}
          <Button href="/reservar" className="py-2">
            Reservar cita
          </Button>
        </div>

        {/* Botón del menú en celular */}
        <button
          type="button"
          className="p-2 text-marron md:hidden"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
        >
          {abierto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menú desplegable en celular */}
      {abierto && (
        <div className="border-t border-beige-medio bg-crema px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Móvil">
            {todosLosEnlaces.map((enlace) => (
              <Link
                key={enlace.href}
                href={enlace.href}
                onClick={cerrarMenu}
                className="text-sm text-marron"
              >
                {enlace.texto}
              </Link>
            ))}

            {!cargando &&
              (usuario ? (
                <button
                  type="button"
                  onClick={cerrarSesion}
                  className="text-left text-sm text-marron-suave"
                >
                  Cerrar sesión
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={cerrarMenu}
                  className="text-sm text-marron"
                >
                  Iniciar sesión
                </Link>
              ))}

            <Button href="/reservar" onClick={cerrarMenu}>
              Reservar cita
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}