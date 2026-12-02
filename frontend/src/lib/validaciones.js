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
const REGEX_HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

export function validarEmpleado({ nombre, apellido, telefono, especialidad }) {
  const errores = {};

  if (!textoValido(nombre, 2, 80))
    errores.nombre = "El nombre debe tener entre 2 y 80 caracteres";
  if (!textoValido(apellido, 2, 80))
    errores.apellido = "El apellido debe tener entre 2 y 80 caracteres";
  if (telefono && !REGEX_TELEFONO.test(telefono.trim()))
    errores.telefono = "Usa solo números, +, espacios o guiones (6 a 20)";
  if (!textoValido(especialidad, 3, 100))
    errores.especialidad = "La especialidad debe tener entre 3 y 100 caracteres";

  return errores;
}

export function validarHorario({ empleado_id, dia_semana, hora_inicio, hora_fin }) {
  const errores = {};

  if (!Number.isInteger(Number(empleado_id)) || Number(empleado_id) <= 0)
    errores.empleado_id = "Elige una profesional";

  const dia = Number(dia_semana);
  if (!Number.isInteger(dia) || dia < 1 || dia > 7)
    errores.dia_semana = "Elige un día";

  if (!REGEX_HORA.test(hora_inicio || ""))
    errores.hora_inicio = "Indica la hora de inicio";
  if (!REGEX_HORA.test(hora_fin || ""))
    errores.hora_fin = "Indica la hora de fin";
  if (!errores.hora_inicio && !errores.hora_fin && hora_fin <= hora_inicio)
    errores.hora_fin = "La hora de fin debe ser posterior a la de inicio";

  return errores;
}

export function validarConfiguracion({
  nombre_salon,
  direccion,
  telefono,
  correo,
  horario_atencion,
}) {
  const errores = {};

  if (!textoValido(nombre_salon, 2, 100))
    errores.nombre_salon = "El nombre debe tener entre 2 y 100 caracteres";
  if (!textoValido(direccion, 5, 200))
    errores.direccion = "La dirección debe tener entre 5 y 200 caracteres";
  if (!REGEX_TELEFONO.test((telefono || "").trim()))
    errores.telefono = "Usa solo números, +, espacios o guiones (6 a 20)";
  if (!REGEX_CORREO.test((correo || "").trim()))
    errores.correo = "Ingresa un correo válido";
  if (!textoValido(horario_atencion, 5, 200))
    errores.horario_atencion = "El horario debe tener entre 5 y 200 caracteres";

  return errores;
}

export function validarPerfil({ nombre, apellido, telefono }) {
  const errores = {};

  if (!textoValido(nombre, 2, 80))
    errores.nombre = "El nombre debe tener entre 2 y 80 caracteres";
  if (!textoValido(apellido, 2, 80))
    errores.apellido = "El apellido debe tener entre 2 y 80 caracteres";
  if (telefono && !REGEX_TELEFONO.test(telefono.trim()))
    errores.telefono = "Usa solo números, +, espacios o guiones (6 a 20)";

  return errores;
}