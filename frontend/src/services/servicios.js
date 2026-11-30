import { cache } from "react";
import { llamarBackend } from "@/lib/backend";

const ERROR_CARGA =
  "No se pudieron cargar los servicios. Intenta nuevamente en unos minutos.";

export const obtenerServicios = cache(async (categoria) => {
  const consulta = categoria
    ? `?categoria=${encodeURIComponent(categoria)}`
    : "";
  const { status, data } = await llamarBackend(`/services${consulta}`);

  if (status !== 200 || !data?.ok) throw new Error(ERROR_CARGA);
  return data.datos;
});

export const obtenerCategorias = cache(async () => {
  const { status, data } = await llamarBackend("/services/categories");

  if (status !== 200 || !data?.ok) throw new Error(ERROR_CARGA);
  return data.datos;
});

// Devuelve null si el servicio no existe (o está inactivo)
export const obtenerServicio = cache(async (id) => {
  const { status, data } = await llamarBackend(`/services/${id}`);

  if (status === 404) return null;
  if (status !== 200 || !data?.ok) throw new Error(ERROR_CARGA);
  return data.datos;
});