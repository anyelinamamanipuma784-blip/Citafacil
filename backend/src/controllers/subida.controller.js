const { PREFIJO_PUBLICO } = require("../utils/archivos");
const { exito } = require("../utils/respuestas");

// El middleware de subida ya guardó el archivo en req.file
const imagenServicio = (req, res) => {
  exito(
    res,
    { ruta: `${PREFIJO_PUBLICO}${req.file.filename}` },
    "Imagen subida correctamente",
    201
  );
};

module.exports = { imagenServicio };