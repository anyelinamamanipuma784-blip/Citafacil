// Validaciones del formulario (replican las del backend para dar
// respuesta inmediata; el backend sigue siendo quien decide)
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGEX_TELEFONO = /^[0-9+\s-]{6,20}$/;

const textoValido = (valor, min, max) =>
  typeof valor === "string" &&
  valor.trim().length >= min &&
  valor.trim().length <= max;

function mensajePassword(password) {
  if (typeof password !== "string" || password.length < 8) {
    return "La contraseña debe tener al menos 8 caracteres";
  }
  if (new TextEncoder().encode(password).length > 72) {
    return "La contraseña es demasiado larga (máximo 72 caracteres)";
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "La contraseña debe incluir al menos una letra y un número";
  }
  return null;
}

export function validarLogin({ correo, password }) {
  const errores = {};

  if (!REGEX_CORREO.test((correo || "").trim()))
    errores.correo = "Ingresa un correo válido";
  if (!password) errores.password = "Ingresa tu contraseña";

  return errores;
}

export function validarRegistro({
  nombre,
  apellido,
  correo,
  telefono,
  password,
  confirmar,
}) {
  const errores = {};

  if (!textoValido(nombre, 2, 80))
    errores.nombre = "El nombre debe tener entre 2 y 80 caracteres";
  if (!textoValido(apellido, 2, 80))
    errores.apellido = "El apellido debe tener entre 2 y 80 caracteres";
  if (!REGEX_CORREO.test((correo || "").trim()))
    errores.correo = "Ingresa un correo válido";
  if (telefono && !REGEX_TELEFONO.test(telefono.trim()))
    errores.telefono = "Usa solo números, +, espacios o guiones (6 a 20)";

  const errorPassword = mensajePassword(password);
  if (errorPassword) errores.password = errorPassword;

  if (!errores.password && password !== confirmar)
    errores.confirmar = "Las contraseñas no coinciden";

  return errores;
}