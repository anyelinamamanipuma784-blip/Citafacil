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