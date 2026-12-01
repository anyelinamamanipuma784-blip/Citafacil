import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_TOKEN, DURACION_SESION } from "./constantes";
import { llamarBackend } from "./backend";

export async function guardarToken(token) {
  const almacen = await cookies();
  almacen.set(COOKIE_TOKEN, token, {
    httpOnly: true, // JavaScript del navegador no puede leerla
    secure: process.env.NODE_ENV === "production", // solo HTTPS en producción
    sameSite: "lax", // no se envía en peticiones POST desde otros sitios
    path: "/",
    maxAge: DURACION_SESION,
  });
}

export async function borrarToken() {
  const almacen = await cookies();
  almacen.delete(COOKIE_TOKEN);
}

// Token de la cookie, para llamar al backend desde el servidor de Next.js
export async function obtenerTokenSesion() {
  const almacen = await cookies();
  return almacen.get(COOKIE_TOKEN)?.value ?? null;
}

// Devuelve el usuario si la cookie tiene un token válido; si no, null.
// "cache" evita llamar al backend varias veces dentro de una misma petición.
export const obtenerUsuario = cache(async () => {
  const token = await obtenerTokenSesion();
  if (!token) return null;

  const { status, data } = await llamarBackend("/auth/profile", { token });
  if (status !== 200 || !data?.ok) return null;

  return data.datos;
});

// Para páginas que exigen sesión
export async function requerirSesion(destino = "/") {
  const usuario = await obtenerUsuario();
  if (!usuario) {
    redirect(`/login?redirect=${encodeURIComponent(destino)}`);
  }
  return usuario;
}

// Para páginas que exigen rol administrador
export async function requerirAdmin(destino = "/admin") {
  const usuario = await requerirSesion(destino);
  if (usuario.rol !== "administrador") {
    redirect("/");
  }
  return usuario;
}