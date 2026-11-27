const Empleado = require("../models/empleado.model");
const asyncHandler = require("../utils/asyncHandler");
const { exito, error } = require("../utils/respuestas");

const listar = asyncHandler(async (req, res) => {
  const empleados = await Empleado.listar({
    incluirInactivos: req.query.incluirInactivos === "true",
  });
  exito(res, empleados, "Empleados obtenidos");
});

const obtener = asyncHandler(async (req, res) => {
  const empleado = await Empleado.obtenerPorId(req.params.id);
  if (!empleado) return error(res, 404, "Empleado no encontrado");
  exito(res, empleado, "Empleado obtenido");
});

const crear = asyncHandler(async (req, res) => {
  const empleado = await Empleado.crear(req.body);
  exito(res, empleado, "Empleado creado correctamente", 201);
});

const actualizar = asyncHandler(async (req, res) => {
  const existente = await Empleado.obtenerPorId(req.params.id);
  if (!existente) return error(res, 404, "Empleado no encontrado");

  const empleado = await Empleado.actualizar(req.params.id, req.body);
  exito(res, empleado, "Empleado actualizado correctamente");
});

const desactivar = asyncHandler(async (req, res) => {
  const existente = await Empleado.obtenerPorId(req.params.id);
  if (!existente) return error(res, 404, "Empleado no encontrado");

  const empleado = await Empleado.desactivar(req.params.id);
  exito(res, empleado, "Empleado desactivado correctamente");
});

module.exports = { listar, obtener, crear, actualizar, desactivar };