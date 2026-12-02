const crypto = require("crypto");
const config = require("../config/env");
const { error } = require("../utils/respuestas");

// Comparación en tiempo constante, para no filtrar el secreto por tiempos de respuesta
const iguales = (a, b) => {
  const bufferA = Buffer.from(String(a));
  const bufferB = Buffer.from(String(b));
  return (
    bufferA.length === bufferB.length && crypto.timingSafeEqual(bufferA, bufferB)
  );
};

// Solo deja pasar peticiones que traen el secreto compartido
const soloInterno = (req, res, next) => {
  const esperado = config.internalSecret;

  if (!esperado || esperado.length < 32) {
    return error(res, 503, "El inicio de sesión con Google no está configurado");
  }
  if (!iguales(req.headers["x-internal-secret"] || "", esperado)) {
    return error(res, 403, "Acceso no permitido");
  }
  next();
};

module.exports = { soloInterno };