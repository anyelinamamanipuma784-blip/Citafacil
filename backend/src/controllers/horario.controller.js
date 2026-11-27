const Horario = require("../models/horario.model");
const Empleado = require("../models/empleado.model");
const asyncHandler = require("../utils/asyncHandler");
const { exito, error } = require("../utils/respuestas");

const listar = asyncHandler(async (req, res) => {
  let empleadoId = null;

  if (req.query.empleado_id !== undefined) {
    empleadoId = Number(req.query.empleado_id);
    if (!Number.isInteger(empleadoId) || empleadoId <= 0) {
      return error(res, 400, "empleado_id debe ser un número entero positivo");
    }
  }

  const horarios = await Horario.listar({ empleadoId });
  exito(res, horarios, "Horarios obtenidos");
});

const crear = asyncHandler(async (req, res) => {
  const empleado = await Empleado.obtenerPorId(req.body.empleado_id);
  if (!empleado) return error(res, 404, "El empleado indicado no existe");

  if (await Horario.hayCruce(req.body)) {
    return error(res, 409, "El horario se cruza con otro ya registrado para ese empleado y día");
  }

  const horario = await Horario.crear(req.body);
  exito(res, horario, "Horario creado correctamente", 201);
});

const actualizar = asyncHandler(async (req, res) => {
  const existente = await Horario.obtenerPorId(req.params.id);
  if (!existente) return error(res, 404, "Horario no encontrado");

  const empleado = await Empleado.obtenerPorId(req.body.empleado_id);
  if (!empleado) return error(res, 404, "El empleado indicado no existe");

  if (await Horario.hayCruce(req.body, req.params.id)) {
    return error(res, 409, "El horario se cruza con otro ya registrado para ese empleado y día");
  }

  const horario = await Horario.actualizar(req.params.id, req.body);
  exito(res, horario, "Horario actualizado correctamente");
});

const eliminar = asyncHandler(async (req, res) => {
  const existente = await Horario.obtenerPorId(req.params.id);
  if (!existente) return error(res, 404, "Horario no encontrado");

  await Horario.eliminar(req.params.id);
  exito(res, null, "Horario eliminado correctamente");
});

module.exports = { listar, crear, actualizar, eliminar };