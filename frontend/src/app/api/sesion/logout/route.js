import { NextResponse } from "next/server";
import { borrarToken } from "@/lib/sesion";

export async function POST() {
  await borrarToken();
  return NextResponse.json({ ok: true });
}