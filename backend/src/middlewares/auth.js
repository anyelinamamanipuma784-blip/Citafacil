const Usuario = require("../models/usuario.model");
const asyncHandler = require("../utils/asyncHandler");
const { verificarToken } = require("../utils/jwt");
const { error } = require("../utils/respuestas");

const extraerToken = (req) => {
  const [tipo, token] = (req.headers.authorization || "").split(" ");
  return tipo === "Bearer" && token ? token : null;
};

// Exige un token válido en el encabezado: Authorization: Bearer <token>
const autenticar = asyncHandler(async (req, res, next) => {
  const token = extraerToken(req);
  if (!token) {
    return error(res, 401, "Debes iniciar sesión");
  }

  let payload;
  try {
    payload = verificarToken(token);
  } catch (err) {
    const mensaje =
      err.name === "TokenExpiredError"
        ? "Tu sesión expiró, inicia sesión nuevamente"
        : "Token inválido";
    return error(res, 401, mensaje);
  }

  // Volvemos a leer al usuario: el rol real es el de la base de datos
  const usuario = await Usuario.obtenerPorId(payload.id);
  if (!usuario) {
    return error(res, 401, "El usuario ya no existe");
  }

  req.usuario = usuario;
  next();
});

// Para rutas públicas que muestran más datos a un administrador:
// si hay un token válido identifica al usuario; si no, sigue como visitante
const autenticarOpcional = asyncHandler(async (req, res, next) => {
  const token = extraerToken(req);

  let payload = null;
  if (token) {
    try {
      payload = verificarToken(token);
    } catch {
      payload = null; // token inválido o vencido: se trata como visitante
    }
  }

  if (payload) {
    const usuario = await Usuario.obtenerPorId(payload.id);
    if (usuario) req.usuario = usuario;
  }

  next();
});

// Permite el paso solo a los roles indicados (se usa después de autenticar)
const autorizar =
  (...roles) =>
  (req, res, next) => {
    if (!req.usuario || !roles.includes(req.usuario.rol)) {
      return error(res, 403, "No tienes permisos para realizar esta acción");
    }
    next();
  };

const soloAdmin = autorizar("administrador");

// El administrador accede a cualquier recurso; el cliente, solo al suyo.
// Va después de validarId para que req.params.id ya sea un número.
const propietarioOAdmin = (req, res, next) => {
  if (
    req.usuario.rol === "administrador" ||
    req.usuario.id === req.params.id
  ) {
    return next();
  }
  return error(res, 403, "No tienes permisos para acceder a este recurso");
};

module.exports = {
  autenticar,
  autenticarOpcional,
  autorizar,
  soloAdmin,
  propietarioOAdmin,
};