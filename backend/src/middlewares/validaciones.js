const { error } = require("../utils/respuestas");
const {
  esTexto,
  esNumero,
  esEntero,
  esHora,
  normalizarHora,
  esTelefono,
  esCorreo,
  esEstado,
} = require("../utils/validadores");

// Si hay errores responde 400; si no, deja pasar la petición
const responderSiHayErrores = (res, errores) => {
  if (Object.keys(errores).length > 0) {
    error(res, 400, "Datos inválidos", errores);
    return true;
  }
  return false;
};

// Valida que :id sea un entero positivo
const validarId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return error(res, 400, "El id debe ser un número entero positivo");
  }
  req.params.id = id;
  next();
};

// Solo rutas internas a imágenes (ej. /images/servicios/foto.jpg).
// Rechaza URLs externas y rutas con ".." para evitar trampas.
const esRutaImagen = (valor) =>
  typeof valor === "string" &&
  valor.length <= 255 &&
  !valor.includes("..") &&
  /^\/[A-Za-z0-9_\-/.]+\.(jpg|jpeg|png|webp)$/i.test(valor);

const validarServicio = (req, res, next) => {
  const body = req.body || {};
  const errores = {};

  if (!esTexto(body.nombre, 3, 100))
    errores.nombre = "El nombre es obligatorio (3 a 100 caracteres)";
  if (
    body.descripcion !== undefined &&
    body.descripcion !== null &&
    body.descripcion !== "" &&
    !esTexto(body.descripcion, 1, 1000)
  )
    errores.descripcion = "La descripción no puede superar 1000 caracteres";
  if (!esTexto(body.categoria, 2, 50))
    errores.categoria = "La categoría es obligatoria (2 a 50 caracteres)";
  if (
    body.imagen !== undefined &&
    body.imagen !== null &&
    body.imagen !== "" &&
    !esRutaImagen(body.imagen)
  )
    errores.imagen =
      "La imagen debe ser una ruta interna que empiece con / y termine en .jpg, .png o .webp";
  if (!esNumero(body.precio, 0, 9999.99))
    errores.precio = "El precio debe ser un número entre 0 y 9999.99";
  if (!esEntero(body.duracion, 5, 480))
    errores.duracion = "La duración debe ser un entero entre 5 y 480 minutos";
  if (body.estado !== undefined && !esEstado(body.estado))
    errores.estado = "El estado debe ser 'activo' o 'inactivo'";

  if (responderSiHayErrores(res, errores)) return;

  req.body = {
    nombre: body.nombre.trim(),
    descripcion: body.descripcion ? String(body.descripcion).trim() : null,
    categoria: body.categoria.trim(),
    imagen: body.imagen ? String(body.imagen).trim() : null,
    precio: Number(body.precio),
    duracion: Number(body.duracion),
    estado: body.estado ?? null,
  };
  next();
};

const validarEmpleado = (req, res, next) => {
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
  if (!esTexto(body.especialidad, 3, 100))
    errores.especialidad = "La especialidad es obligatoria (3 a 100 caracteres)";
  if (body.estado !== undefined && !esEstado(body.estado))
    errores.estado = "El estado debe ser 'activo' o 'inactivo'";

  if (responderSiHayErrores(res, errores)) return;

  req.body = {
    nombre: body.nombre.trim(),
    apellido: body.apellido.trim(),
    telefono: body.telefono ? body.telefono.trim() : null,
    especialidad: body.especialidad.trim(),
    estado: body.estado ?? null,
  };
  next();
};

const validarHorario = (req, res, next) => {
  const body = req.body || {};
  const errores = {};

  if (!esEntero(body.empleado_id, 1, 4294967295))
    errores.empleado_id = "El empleado es obligatorio";
  if (!esEntero(body.dia_semana, 1, 7))
    errores.dia_semana = "El día debe ser un número de 1 (lunes) a 7 (domingo)";
  if (!esHora(body.hora_inicio))
    errores.hora_inicio = "La hora de inicio debe tener formato HH:MM";
  if (!esHora(body.hora_fin))
    errores.hora_fin = "La hora de fin debe tener formato HH:MM";

  if (
    !errores.hora_inicio &&
    !errores.hora_fin &&
    normalizarHora(body.hora_fin) <= normalizarHora(body.hora_inicio)
  )
    errores.hora_fin = "La hora de fin debe ser posterior a la de inicio";

  if (responderSiHayErrores(res, errores)) return;

  req.body = {
    empleado_id: Number(body.empleado_id),
    dia_semana: Number(body.dia_semana),
    hora_inicio: normalizarHora(body.hora_inicio),
    hora_fin: normalizarHora(body.hora_fin),
  };
  next();
};

const validarConfiguracion = (req, res, next) => {
  const body = req.body || {};
  const errores = {};

  if (!esTexto(body.nombre_salon, 2, 100))
    errores.nombre_salon = "El nombre del salón es obligatorio (2 a 100 caracteres)";
  if (!esTexto(body.direccion, 5, 200))
    errores.direccion = "La dirección es obligatoria (5 a 200 caracteres)";
  if (!esTelefono(body.telefono))
    errores.telefono = "El teléfono no es válido";
  if (!esCorreo(body.correo))
    errores.correo = "El correo no es válido";
  if (!esTexto(body.horario_atencion, 5, 200))
    errores.horario_atencion = "El horario de atención es obligatorio (5 a 200 caracteres)";

  if (responderSiHayErrores(res, errores)) return;

  req.body = {
    nombre_salon: body.nombre_salon.trim(),
    direccion: body.direccion.trim(),
    telefono: body.telefono.trim(),
    correo: body.correo.trim(),
    horario_atencion: body.horario_atencion.trim(),
  };
  next();
};

module.exports = {
  validarId,
  validarServicio,
  validarEmpleado,
  validarHorario,
  validarConfiguracion,
};