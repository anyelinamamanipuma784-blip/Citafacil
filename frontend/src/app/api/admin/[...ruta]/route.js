import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_TOKEN } from "@/lib/constantes";

const API_URL = process.env.API_URL || "http://localhost:4000/api";

// Solo se pueden reenviar peticiones a estos módulos del backend
const PERMITIDOS = [
  "services",
  "employees",
  "schedules",
  "settings",
  "uploads",
  "clients",
  "appointments",
];

const responder = (mensaje, status) =>
  NextResponse.json({ ok: false, mensaje }, { status });

async function reenviar(request, { params }) {
  const { ruta } = await params;

  if (!PERMITIDOS.includes(ruta[0])) {
    return responder("Ruta no encontrada", 404);
  }
  if (ruta.some((tramo) => tramo === "." || tramo === "..")) {
    return responder("Ruta inválida", 400);
  }

  const almacen = await cookies();
  const token = almacen.get(COOKIE_TOKEN)?.value;
  if (!token) return responder("Debes iniciar sesión", 401);

  const { search } = new URL(request.url);
  const destino = `${API_URL}/${ruta.map(encodeURIComponent).join("/")}${search}`;

  const headers = { Authorization: `Bearer ${token}` };
  let body;

  if (request.method === "POST" || request.method === "PUT") {
    const tipo = request.headers.get("content-type") || "";

    if (tipo.includes("multipart/form-data")) {
      // Subida de archivos: fetch arma solo el encabezado con su "boundary"
      body = await request.formData();
    } else {
      headers["Content-Type"] = "application/json";
      body = await request.text();
    }
  }

  let respuesta;
  try {
    respuesta = await fetch(destino, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });
  } catch {
    return responder("No se pudo conectar con el servidor", 503);
  }

  const data = await respuesta.json().catch(() => null);
  if (!data) return responder("Respuesta inválida del servidor", 502);

  return NextResponse.json(data, { status: respuesta.status });
}

export {
  reenviar as GET,
  reenviar as POST,
  reenviar as PUT,
  reenviar as DELETE,
};