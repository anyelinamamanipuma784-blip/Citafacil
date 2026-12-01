import { cache } from "react";
import { llamarBackend } from "@/lib/backend";

// Datos del salón (nombre, dirección, teléfono, correo, horario)
export const obtenerConfiguracion = cache(async () => {
  const { status, data } = await llamarBackend("/settings");

  if (status !== 200 || !data?.ok) {
    throw new Error("No se pudo cargar la información del salón.");
  }
  return data.datos;
});