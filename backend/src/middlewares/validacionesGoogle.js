const { error } = require("../utils/respuestas");
const { esCorreo } = require("../utils/validadores");

const limpiar = (valor, max) =>
  typeof valor === "string" ? valor.trim().slice(0, max) : "";

const validarGoogle = (req, res, next) => {
  const body = req.body || {};

  if (!esCorreo(body.correo)) {
    return error(res, 400, "Datos inválidos", {
      correo: "El correo no es válido",
    });
  }

  req.body = {
    correo: body.correo.trim().toLowerCase(),
    nombre: limpiar(body.nombre, 80) || "Cliente",
    apellido: limpiar(body.apellido, 80),
  };
  next();
};

module.exports = { validarGoogle };