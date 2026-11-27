// Funciones que el navegador usa para hablar con las rutas /api/sesion

async function enviar(url, cuerpo) {
  try {
    const respuesta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo ?? {}),
    });
    const datos = await respuesta.json().catch(() => ({}));
    return { ...datos, ok: respuesta.ok && datos.ok === true };
  } catch {
    return { ok: false, mensaje: "No se pudo conectar con el servidor" };
  }
}

export const iniciarSesion = (datos) => enviar("/api/sesion/login", datos);
export const registrarCuenta = (datos) => enviar("/api/sesion/registro", datos);
export const cerrarSesion = () => enviar("/api/sesion/logout");

export async function obtenerSesion() {
  try {
    const respuesta = await fetch("/api/sesion/me", { cache: "no-store" });
    const datos = await respuesta.json();
    return datos.usuario ?? null;
  } catch {
    return null;
  }
}