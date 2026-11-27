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

  // Solo reenviamos los campos permitidos (nunca el rol)
  const { status, data } = await llamarBackend("/auth/register", {
    method: "POST",
    body: {
      nombre: body.nombre,
      apellido: body.apellido,
      correo: body.correo,
      telefono: body.telefono,
      password: body.password,
    },
  });

  if (status === 201 && data?.ok) {
    await guardarToken(data.datos.token);
    return NextResponse.json(
      { ok: true, usuario: data.datos.usuario },
      { status: 201 }
    );
  }

  return NextResponse.json(
    data ?? { ok: false, mensaje: "Error al crear la cuenta" },
    { status }
  );
}