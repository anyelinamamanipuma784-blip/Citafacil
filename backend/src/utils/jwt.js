const jwt = require("jsonwebtoken");
const config = require("../config/env");

// El token solo lleva el id y el rol; nunca datos sensibles
const generarToken = (usuario) =>
  jwt.sign({ id: usuario.id, rol: usuario.rol }, config.jwt.secret, {
    algorithm: "HS256",
    expiresIn: config.jwt.expiresIn,
  });

// Lanza error si el token es inválido o expiró
const verificarToken = (token) =>
  jwt.verify(token, config.jwt.secret, { algorithms: ["HS256"] });

module.exports = { generarToken, verificarToken };