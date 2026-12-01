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

const TIPOS_IMAGEN = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGEN_BYTES = 2 * 1024 * 1024; // 2 MB

export function validarServicio(
  { nombre, categoria, descripcion, precio, duracion },
  archivo
) {
  const errores = {};

  if (!textoValido(nombre, 3, 100))
    errores.nombre = "El nombre debe tener entre 3 y 100 caracteres";
  if (!textoValido(categoria, 2, 50))
    errores.categoria = "La categoría debe tener entre 2 y 50 caracteres";
  if (descripcion && descripcion.trim().length > 1000)
    errores.descripcion = "La descripción no puede superar 1000 caracteres";

  const precioNumero = Number(precio);
  if (
    String(precio).trim() === "" ||
    !Number.isFinite(precioNumero) ||
    precioNumero < 0 ||
    precioNumero > 9999.99
  )
    errores.precio = "El precio debe ser un número entre 0 y 9999.99";

  const duracionNumero = Number(duracion);
  if (
    String(duracion).trim() === "" ||
    !Number.isInteger(duracionNumero) ||
    duracionNumero < 5 ||
    duracionNumero > 480
  )
    errores.duracion = "La duración debe ser un entero entre 5 y 480 minutos";

  if (archivo) {
    if (!TIPOS_IMAGEN.includes(archivo.type))
      errores.imagen = "La imagen debe ser JPG, PNG o WEBP";
    else if (archivo.size > MAX_IMAGEN_BYTES)
      errores.imagen = "La imagen no puede superar los 2 MB";
  }

  return errores;
}