// Llamadas del navegador al proxy administrativo (/api/admin/...)

async function pedir(ruta, { method = "GET", json, formData } = {}) {
  try {
    const respuesta = await fetch(`/api/admin/${ruta}`, {
      method,
      headers: json ? { "Content-Type": "application/json" } : undefined,
      body: json ? JSON.stringify(json) : formData,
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

export const listarServiciosAdmin = () =>
  pedir("services?incluirInactivos=true");

export const crearServicio = (datos) =>
  pedir("services", { method: "POST", json: datos });

export const actualizarServicio = (id, datos) =>
  pedir(`services/${id}`, { method: "PUT", json: datos });

export const desactivarServicio = (id) =>
  pedir(`services/${id}`, { method: "DELETE" });

export function subirImagenServicio(archivo) {
  const formData = new FormData();
  formData.append("imagen", archivo);
  return pedir("uploads/services", { method: "POST", formData });
}