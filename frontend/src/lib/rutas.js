// Evita "open redirect": solo aceptamos rutas internas del propio sitio.
// Rechaza cosas como "//sitio-malo.com" o "https://sitio-malo.com"
export function rutaSegura(ruta, porDefecto = "/") {
  if (typeof ruta !== "string") return porDefecto;
  if (!ruta.startsWith("/") || ruta.startsWith("//") || ruta.includes("\\")) {
    return porDefecto;
  }
  return ruta;
}