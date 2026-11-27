const { error } = require("../utils/respuestas");
const { esTexto, esCorreo, esTelefono } = require("../utils/validadores");

// bcrypt solo usa los primeros 72 bytes de la contraseña
const passwordValida = (valor) =>
  typeof valor === "string" &&
  valor.length >= 8 &&
  Buffer.byteLength(valor, "utf8") <= 72 &&
  /[A-Za-z]/.test(valor) &&
  /\d/.test(valor);

const validarRegistro = (req, res, next) => {
  const body = req.body || {};
  const errores = {};

  if (!esTexto(body.nombre, 2, 80))
    errores.nombre = "El nombre es obligatorio (2 a 80 caracteres)";
  if (!esTexto(body.apellido, 2, 80))
    errores.apellido = "El apellido es obligatorio (2 a 80 caracteres)";
  if (!esCorreo(body.correo)) errores.correo = "El correo no es válido";
  if (
    body.telefono !== undefined &&
    body.telefono !== null &&
    body.telefono !== "" &&
    !esTelefono(body.telefono)
  )
    errores.telefono = "El teléfono solo puede tener números, +, espacios y guiones (6 a 20)";
  if (!passwordValida(body.password))
    errores.password =
      "La contraseña debe tener entre 8 y 72 caracteres, con al menos una letra y un número";

  if (Object.keys(errores).length > 0)
    return error(res, 400, "Datos inválidos", errores);

  // Solo copiamos los campos permitidos: el rol NUNCA se toma del body
  req.body = {
    nombre: body.nombre.trim(),
    apellido: body.apellido.trim(),
    correo: body.correo.trim().toLowerCase(),
    telefono: body.telefono ? body.telefono.trim() : null,
    password: body.password,
  };
  next();
};

const validarLogin = (req, res, next) => {
  const body = req.body || {};
  const errores = {};

  if (!esCorreo(body.correo)) errores.correo = "El correo no es válido";
  if (
    typeof body.password !== "string" ||
    body.password.length === 0 ||
    Buffer.byteLength(body.password, "utf8") > 72
  )
    errores.password = "La contraseña es obligatoria";

  if (Object.keys(errores).length > 0)
    return error(res, 400, "Datos inválidos", errores);

  req.body = {
    correo: body.correo.trim().toLowerCase(),
    password: body.password,
  };
  next();
};

const validarPerfil = (req, res, next) => {
  const body = req.body || {};
  const errores = {};

  if (!esTexto(body.nombre, 2, 80))
    errores.nombre = "El nombre es obligatorio (2 a 80 caracteres)";
  if (!esTexto(body.apellido, 2, 80))
    errores.apellido = "El apellido es obligatorio (2 a 80 caracteres)";
  if (
    body.telefono !== undefined &&
    body.telefono !== null &&
    body.telefono !== "" &&
    !esTelefono(body.telefono)
  )
    errores.telefono = "El teléfono solo puede tener números, +, espacios y guiones (6 a 20)";

  if (Object.keys(errores).length > 0)
    return error(res, 400, "Datos inválidos", errores);

  req.body = {
    nombre: body.nombre.trim(),
    apellido: body.apellido.trim(),
    telefono: body.telefono ? body.telefono.trim() : null,
  };
  next();
};

module.exports = { validarRegistro, validarLogin, validarPerfil };