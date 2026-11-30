import { NextResponse } from "next/server";
import { COOKIE_TOKEN } from "@/lib/constantes";

// Primera barrera: si no hay cookie de sesión, manda a /login.
// OJO: aquí solo se comprueba que la cookie EXISTA. La validación real
// del token y del rol la hace cada página con requerirSesion/requerirAdmin.
export function proxy(request) {
  const token = request.cookies.get(COOKIE_TOKEN)?.value;

  if (!token) {
    const url = new URL("/login", request.url);
    url.searchParams.set(
      "redirect",
      request.nextUrl.pathname + request.nextUrl.search
    );
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/perfil/:path*",
    "/mis-citas/:path*",
    "/reservar/:path*",
    "/admin/:path*",
  ],
};