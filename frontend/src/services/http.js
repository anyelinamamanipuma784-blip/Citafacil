// Llamadas del navegador al proxy (/api/admin/...). El token lo pone el proxy.
export async function pedirApi(ruta, { method = "GET", json } = {}) {
  try {
    const respuesta = await fetch(`/api/admin/${ruta}`, {
      method,
      headers: json ? { "Content-Type": "application/json" } : undefined,
      body: json ? JSON.stringify(json) : undefined,
      cache: "no-store",
    });
    const datos = await respuesta.json().catch(() => ({}));

    return {
      ...datos,
      ok: respuesta.ok && datos.ok === true,
      status: respuesta.status,
    };
  } catch {
    return { ok: false, status: 0, mensaje: "No se pudo conectar con el servidor" };
  }
}