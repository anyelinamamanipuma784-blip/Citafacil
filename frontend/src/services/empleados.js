import { cache } from "react";
import { llamarBackend } from "@/lib/backend";

export const obtenerEmpleados = cache(async () => {
  const { status, data } = await llamarBackend("/employees");

  if (status !== 200 || !data?.ok) {
    throw new Error("No se pudo cargar el equipo del salón.");
  }
  return data.datos;
});