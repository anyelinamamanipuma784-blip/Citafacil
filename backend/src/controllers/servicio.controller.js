const Servicio = require("../models/servicio.model");
const asyncHandler = require("../utils/asyncHandler");
const { eliminarImagenSubida } = require("../utils/archivos");
const { exito, error } = require("../utils/respuestas");

const esAdmin = (req) => req.usuario?.rol === "administrador";

const listar = asyncHandler(async (req, res) => {
  const servicios = await Servicio.listar({
    categoria: req.query.categoria,
    // Los servicios inactivos solo los puede ver un administrador
    incluirInactivos: req.query.incluirInactivos === "true" && esAdmin(req),
  });
  exito(res, servicios, "Servicios obtenidos");
});

const listarCategorias = asyncHandler(async (req, res) => {
  const categorias = await Servicio.listarCategorias();
  exito(res, categorias, "Categorías obtenidas");
});

const obtener = asyncHandler(async (req, res) => {
  const servicio = await Servicio.obtenerPorId(req.params.id);

  // Para el público, un servicio inactivo no existe
  if (!servicio || (servicio.estado !== "activo" && !esAdmin(req))) {
    return error(res, 404, "Servicio no encontrado");
  }
  exito(res, servicio, "Servicio obtenido");
});

const crear = asyncHandler(async (req, res) => {
  const servicio = await Servicio.crear(req.body);
  exito(res, servicio, "Servicio creado correctamente", 201);
});

const actualizar = asyncHandler(async (req, res) => {
  const existente = await Servicio.obtenerPorId(req.params.id);
  if (!existente) return error(res, 404, "Servicio no encontrado");

  const servicio = await Servicio.actualizar(req.params.id, req.body);

  // Si cambió la foto, borramos la anterior del disco
  if (existente.imagen && existente.imagen !== servicio.imagen) {
    await eliminarImagenSubida(existente.imagen);
  }

  exito(res, servicio, "Servicio actualizado correctamente");
});

// Borrado lógico: el servicio queda inactivo, no se elimina
const desactivar = asyncHandler(async (req, res) => {
  const existente = await Servicio.obtenerPorId(req.params.id);
  if (!existente) return error(res, 404, "Servicio no encontrado");

  const servicio = await Servicio.desactivar(req.params.id);
  exito(res, servicio, "Servicio desactivado correctamente");
});

module.exports = {
  listar,
  listarCategorias,
  obtener,
  crear,
  actualizar,
  desactivar,
};