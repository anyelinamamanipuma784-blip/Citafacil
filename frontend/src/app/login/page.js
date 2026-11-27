import { redirect } from "next/navigation";
import LoginForm from "@/components/auth/LoginForm";
import { obtenerUsuario } from "@/lib/sesion";
import { rutaSegura } from "@/lib/rutas";

export const metadata = {
  title: "Iniciar sesión | Maison Dorée",
  robots: { index: false },
};

export default async function LoginPage({ searchParams }) {
  const { redirect: destino } = await searchParams;

  // Si ya tiene una sesión válida no tiene sentido mostrar el login
  const usuario = await obtenerUsuario();
  if (usuario) {
    redirect(
      rutaSegura(destino, usuario.rol === "administrador" ? "/admin" : "/")
    );
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-beige px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-beige-medio bg-crema p-8 shadow-sm">
        <h1 className="font-titulo text-4xl font-semibold text-marron">
          Bienvenida de nuevo
        </h1>
        <p className="mb-8 mt-2 text-sm text-marron-suave">
          Inicia sesión para reservar y gestionar tus citas.
        </p>
        <LoginForm destino={typeof destino === "string" ? destino : null} />
      </div>
    </main>
  );
}