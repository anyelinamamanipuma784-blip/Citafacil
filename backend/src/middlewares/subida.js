const crypto = require("crypto");
const fs = require("fs");
const multer = require("multer");
const { RUTA_SERVICIOS, eliminarArchivo } = require("../utils/archivos");
const { error } = require("../utils/respuestas");

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB

// Tipo permitido -> extensión con la que guardamos (nunca la del nombre original)
const EXTENSIONES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

// Los primeros bytes de cada formato. El tipo que declara el navegador
// se puede falsificar; esto comprueba el contenido real del archivo.
const FIRMAS = {
  "image/jpeg": (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/png": (b) =>
    b.subarray(0, 8).equals(
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    ),
  "image/webp": (b) =>
    b.subarray(0, 4).toString("ascii") === "RIFF" &&
    b.subarray(8, 12).toString("ascii") === "WEBP",
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, RUTA_SERVICIOS),
  filename: (req, file, cb) =>
    cb(null, `${crypto.randomUUID()}${EXTENSIONES[file.mimetype]}`),
});

const fileFilter = (req, file, cb) => {
  if (EXTENSIONES[file.mimetype]) return cb(null, true);

  const problema = new Error("Tipo de archivo no permitido");
  problema.code = "TIPO_NO_PERMITIDO";
  cb(problema);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_BYTES, files: 1 },
});

// Lee los primeros 12 bytes del archivo guardado
const leerCabecera = async (rutaArchivo) => {
  const archivo = await fs.promises.open(rutaArchivo, "r");
  try {
    const buffer = Buffer.alloc(12);
    await archivo.read(buffer, 0, 12, 0);
    return buffer;
  } finally {
    await archivo.close();
  }
};

// Recibe un campo "imagen", lo valida y lo guarda. Deja el archivo en req.file
const subirImagenServicio = (req, res, next) => {
  upload.single("imagen")(req, res, async (err) => {
    if (err) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return error(res, 400, "La imagen no puede superar los 2 MB");
      }
      if (err.code === "TIPO_NO_PERMITIDO") {
        return error(res, 400, "Solo se permiten imágenes JPG, PNG o WEBP");
      }
      if (err instanceof multer.MulterError) {
        return error(res, 400, "No se pudo procesar la imagen");
      }
      return next(err);
    }

    if (!req.file) {
      return error(res, 400, "Debes enviar una imagen en el campo 'imagen'");
    }

    try {
      const cabecera = await leerCabecera(req.file.path);
      if (!FIRMAS[req.file.mimetype](cabecera)) {
        await eliminarArchivo(req.file.path);
        return error(res, 400, "El archivo no es una imagen válida");
      }
      next();
    } catch (fallo) {
      next(fallo);
    }
  });
};

module.exports = { subirImagenServicio };