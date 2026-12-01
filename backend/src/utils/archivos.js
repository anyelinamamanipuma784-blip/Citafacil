const fs = require("fs");
const path = require("path");

const RUTA_SUBIDAS = path.join(__dirname, "../../uploads");
const RUTA_SERVICIOS = path.join(RUTA_SUBIDAS, "servicios");
const PREFIJO_PUBLICO = "/uploads/servicios/";

// Crea la carpeta de subidas si no existe
fs.mkdirSync(RUTA_SERVICIOS, { recursive: true });

// Borra un archivo; si ya no existe, no pasa nada
const eliminarArchivo = async (rutaArchivo) => {
  try {
    await fs.promises.unlink(rutaArchivo);
  } catch (err) {
    if (err.code !== "ENOENT") {
      console.error("No se pudo borrar el archivo:", err.message);
    }
  }
};

// Borra una imagen subida a partir de su ruta pública (/uploads/servicios/x.jpg).
// Las imágenes propias del sitio (/images/...) no se tocan.
const eliminarImagenSubida = async (rutaPublica) => {
  if (typeof rutaPublica !== "string" || !rutaPublica.startsWith(PREFIJO_PUBLICO)) {
    return;
  }
  // basename evita que una ruta con ".." escape de la carpeta
  const nombre = path.basename(rutaPublica);
  await eliminarArchivo(path.join(RUTA_SERVICIOS, nombre));
};

module.exports = {
  RUTA_SUBIDAS,
  RUTA_SERVICIOS,
  PREFIJO_PUBLICO,
  eliminarArchivo,
  eliminarImagenSubida,
};