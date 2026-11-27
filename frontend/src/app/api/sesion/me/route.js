import { NextResponse } from "next/server";
import { obtenerUsuario } from "@/lib/sesion";

// Devuelve el usuario de la sesión actual, o null si no hay sesión válida
export async function GET() {
  const usuario = await obtenerUsuario();
  return NextResponse.json({ usuario });
}