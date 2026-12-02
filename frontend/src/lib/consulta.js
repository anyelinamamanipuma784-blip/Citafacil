import { llamarBackend } from "./backend";
import { obtenerTokenSesion } from "./sesion";

// Llama al backend desde el servidor de Next.js usando el token de la cookie
export async function consultar(ruta) {
  const token = await obtenerTokenSesion();
  return llamarBackend(ruta, { token });
}