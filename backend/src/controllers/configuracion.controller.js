const Configuracion = require("../models/configuracion.model");
const asyncHandler = require("../utils/asyncHandler");
const { exito, error } = require("../utils/respuestas");

const obtener = asyncHandler(async (req, res) => {
  const configuracion = await Configuracion.obtener();
  if (!configuracion) return error(res, 404, "Configuración no encontrada");
  exito(res, configuracion, "Configuración obtenida");
});

const actualizar = asyncHandler(async (req, res) => {
  const existente = await Configuracion.obtener();
  if (!existente) return error(res, 404, "Configuración no encontrada");

  const configuracion = await Configuracion.actualizar(existente.id, req.body);
  exito(res, configuracion, "Configuración actualizada correctamente");
});

module.exports = { obtener, actualizar };