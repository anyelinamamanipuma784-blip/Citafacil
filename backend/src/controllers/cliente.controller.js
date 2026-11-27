const Usuario = require("../models/usuario.model");
const asyncHandler = require("../utils/asyncHandler");
const { exito, error } = require("../utils/respuestas");

const listar = asyncHandler(async (req, res) => {
  const clientes = await Usuario.listarClientes();
  exito(res, clientes, "Clientes obtenidos");
});

const obtener = asyncHandler(async (req, res) => {
  const usuario = await Usuario.obtenerPorId(req.params.id);
  if (!usuario) return error(res, 404, "Cliente no encontrado");
  exito(res, usuario, "Cliente obtenido");
});

const actualizar = asyncHandler(async (req, res) => {
  const existente = await Usuario.obtenerPorId(req.params.id);
  if (!existente) return error(res, 404, "Cliente no encontrado");

  const usuario = await Usuario.actualizarPerfil(req.params.id, req.body);
  exito(res, usuario, "Perfil actualizado correctamente");
});

module.exports = { listar, obtener, actualizar };