// Llamadas del servidor de Next.js hacia Express.
// Nunca se importa desde componentes del navegador.
const API_URL = process.env.API_URL || "http://localhost:4000/api";

export async function llamarBackend(
  ruta,
  { method = "GET", body, token, headers: extra } = {}
) {
  const headers = { ...extra };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const respuesta = await fetch(`${API_URL}${ruta}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
    const data = await respuesta.json().catch(() => null);
    return { status: respuesta.status, data };
  } catch {
    // Express apagado o inaccesible
    return {
      status: 503,
      data: { ok: false, mensaje: "No se pudo conectar con el servidor" },
    };
  }
}