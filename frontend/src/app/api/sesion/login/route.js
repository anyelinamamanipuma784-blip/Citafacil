import { NextResponse } from "next/server";
import { llamarBackend } from "@/lib/backend";
import { guardarToken } from "@/lib/sesion";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json(
      { ok: false, mensaje: "Petición inválida" },
      { status: 400 }
    );
  }

  const { status, data } = await llamarBackend("/auth/login", {
    method: "POST",
    body: { correo: body.correo, password: body.password },
  });

  if (status === 200 && data?.ok) {
    await guardarToken(data.datos.token);
    // El token NO se devuelve al navegador
    return NextResponse.json({ ok: true, usuario: data.datos.usuario });
  }

  return NextResponse.json(
    data ?? { ok: false, mensaje: "Error al iniciar sesión" },
    { status }
  );
}