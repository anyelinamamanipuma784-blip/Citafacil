// Punto único de comunicación con el backend
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export async function obtenerEstadoApi() {
  const respuesta = await fetch(`${API_URL}/health`, { cache: "no-store" });

  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status}`);
  }

  return respuesta.json();
}