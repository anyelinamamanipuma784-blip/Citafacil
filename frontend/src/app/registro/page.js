import { redirect } from "next/navigation";
import Alert from "@/components/ui/Alert";
import RegisterForm from "@/components/auth/RegisterForm";
import { obtenerUsuario } from "@/lib/sesion";
import { rutaSegura } from "@/lib/rutas";
import { mensajeErrorGoogle } from "@/lib/erroresAuth";

export const metadata = {
  title: "Crear cuenta | Maison Dorée",
  robots: { index: false },
};

export default async function RegistroPage({ searchParams }) {
  const { redirect: destino, error } = await searchParams;

  const usuario = await obtenerUsuario();
  if (usuario) {
    redirect(
      rutaSegura(destino, usuario.rol === "administrador" ? "/admin" : "/")
    );
  }

  const avisoError = mensajeErrorGoogle(error);

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-beige px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-beige-medio bg-crema p-8 shadow-sm">
        <h1 className="font-titulo text-4xl font-semibold text-marron">
          Crea tu cuenta
        </h1>
        <p className="mb-8 mt-2 text-sm text-marron-suave">
          Regístrate para reservar tus citas en Maison Dorée.
        </p>

        {avisoError && (
          <div className="mb-6">
            <Alert>{avisoError}</Alert>
          </div>
        )}

        <RegisterForm destino={typeof destino === "string" ? destino : null} />
      </div>
    </main>
  );
}