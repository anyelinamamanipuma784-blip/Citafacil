import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { llamarBackend } from "@/lib/backend";
import { rutaSegura } from "@/lib/rutas";
import { COOKIE_TOKEN, DURACION_SESION } from "@/lib/constantes";

// Cookies que crea NextAuth: se borran siempre, para que no quede una
// segunda sesión viva y el cierre de sesión sea completo
const COOKIES_NEXTAUTH = [
  "next-auth.session-token",
  "__Secure-next-auth.session-token",
  "next-auth.callback-url",
  "__Secure-next-auth.callback-url",
  "next-auth.csrf-token",
  "__Host-next-auth.csrf-token",
];

export async function GET(request) {
  const base = process.env.NEXTAUTH_URL || request.url;
  const destino = rutaSegura(request.nextUrl.searchParams.get("destino"), "");

  const terminar = (ruta, tokenApp) => {
    const respuesta = NextResponse.redirect(new URL(ruta, base));

    for (const nombre of COOKIES_NEXTAUTH) respuesta.cookies.delete(nombre);

    if (tokenApp) {
      respuesta.cookies.set(COOKIE_TOKEN, tokenApp, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: DURACION_SESION,
      });
    }
    return respuesta;
  };

  // 1) Datos de Google guardados por NextAuth (token cifrado y de pocos minutos)
  const sesionGoogle = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });
  const datos = sesionGoogle?.google;

  if (!datos?.verificado || !datos.correo) {
    return terminar("/login?error=google");
  }

  // 2) Le pedimos a Express el JWT de la aplicación (con el secreto compartido)
  const { status, data } = await llamarBackend("/auth/google", {
    method: "POST",
    headers: { "x-internal-secret": process.env.INTERNAL_API_SECRET ?? "" },
    body: {
      correo: datos.correo,
      nombre: datos.nombre,
      apellido: datos.apellido,
    },
  });

  if ((status !== 200 && status !== 201) || !data?.ok) {
    console.error("Inicio con Google: el backend respondió", status, data?.mensaje);
    return terminar("/login?error=google");
  }

  // 3) Guardamos nuestro token en la cookie y mandamos al usuario a su destino
  const { token, usuario } = data.datos;
  const siguiente =
    destino || (usuario.rol === "administrador" ? "/admin" : "/");

  return terminar(siguiente, token);
}