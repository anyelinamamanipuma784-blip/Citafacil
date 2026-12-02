const { error } = require("../utils/respuestas");
const { esEntero, esHora, esTexto } = require("../utils/validadores");
const { esFechaValida } = require("../utils/fechas");

const ID_MAX = 4294967295;
const ESTADOS = ["pendiente", "confirmada", "cancelada", "completada"];

const vacio = (valor) => valor === undefined || valor === null || valor === "";

const validarDisponibilidad = (req, res, next) => {
  const { servicio_id, fecha, empleado_id } = req.query;
  const errores = {};

  if (!esEntero(servicio_id, 1, ID_MAX))
    errores.servicio_id = "El servicio es obligatorio";
  if (!esFechaValida(fecha))
    errores.fecha = "La fecha debe tener formato AAAA-MM-DD";
  if (!vacio(empleado_id) && !esEntero(empleado_id, 1, ID_MAX))
    errores.empleado_id = "El empleado no es válido";

  if (Object.keys(errores).length > 0)
    return error(res, 400, "Datos inválidos", errores);

  req.consulta = {
    servicio_id: Number(servicio_id),
    fecha,
    empleado_id: vacio(empleado_id) ? null : Number(empleado_id),
  };
  next();
};

const validarCita = (req, res, next) => {
  const body = req.body || {};
  const errores = {};

  if (!esEntero(body.servicio_id, 1, ID_MAX))
    errores.servicio_id = "El servicio es obligatorio";
  if (!vacio(body.empleado_id) && !esEntero(body.empleado_id, 1, ID_MAX))
    errores.empleado_id = "El empleado no es válido";
  if (!esFechaValida(body.fecha))
    errores.fecha = "La fecha debe tener formato AAAA-MM-DD";
  if (!esHora(body.hora_inicio))
    errores.hora_inicio = "La hora debe tener formato HH:MM";
  if (!vacio(body.observaciones) && !esTexto(body.observaciones, 1, 500))
    errores.observaciones = "Las observaciones no pueden superar 500 caracteres";

  if (Object.keys(errores).length > 0)
    return error(res, 400, "Datos inválidos", errores);

  // El usuario NO viene del body: se toma del token
  req.body = {
    servicio_id: Number(body.servicio_id),
    empleado_id: vacio(body.empleado_id) ? null : Number(body.empleado_id),
    fecha: body.fecha,
    hora_inicio: body.hora_inicio.slice(0, 5),
    observaciones: vacio(body.observaciones) ? null : body.observaciones.trim(),
  };
  next();
};

const validarEstadoCita = (req, res, next) => {
  const estado = (req.body || {}).estado;

  if (!ESTADOS.includes(estado)) {
    return error(res, 400, "Datos inválidos", {
      estado: `El estado debe ser: ${ESTADOS.join(", ")}`,
    });
  }

  req.body = { estado };
  next();
};

const validarFiltroCitas = (req, res, next) => {
  const { fecha, estado } = req.query;
  const errores = {};

  if (!vacio(fecha) && !esFechaValida(fecha))
    errores.fecha = "La fecha debe tener formato AAAA-MM-DD";
  if (!vacio(estado) && !ESTADOS.includes(estado))
    errores.estado = `El estado debe ser: ${ESTADOS.join(", ")}`;

  if (Object.keys(errores).length > 0)
    return error(res, 400, "Datos inválidos", errores);

  req.consulta = {
    fecha: vacio(fecha) ? null : fecha,
    estado: vacio(estado) ? null : estado,
  };
  next();
};

module.exports = {
  validarDisponibilidad,
  validarCita,
  validarEstadoCita,
  validarFiltroCitas,
};