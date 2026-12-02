const Servicio = require("../models/servicio.model");
const Empleado = require("../models/empleado.model");
const Reserva = require("../models/reserva.model");
const Reservas = require("../services/reservas.service");
const reglas = require("../config/reglas");
const asyncHandler = require("../utils/asyncHandler");
const { ahoraLima, minutosHasta } = require("../utils/fechas");
const { exito, error } = require("../utils/respuestas");

const esAdmin = (req) => req.usuario?.rol === "administrador";

// Qué cambios de estado están permitidos
const TRANSICIONES = {
  pendiente: ["confirmada", "cancelada"],
  confirmada: ["completada", "cancelada"],
  cancelada: [],
  completada: [],
};

const MENSAJES_ESTADO = {
  confirmada: "Cita confirmada correctamente",
  cancelada: "Cita cancelada correctamente",
  completada: "Cita marcada como completada",
};

// Comprueba que el servicio y el empleado existan y estén activos.
// Devuelve { servicio } o { fallo: { status, mensaje } }
const verificarServicioYEmpleado = async (servicioId, empleadoId) => {
  const servicio = await Servicio.obtenerPorId(servicioId);
  if (!servicio || servicio.estado !== "activo") {
    return { fallo: { status: 404, mensaje: "Servicio no encontrado" } };
  }

  if (empleadoId) {
    const empleado = await Empleado.obtenerPorId(empleadoId);
    if (!empleado || empleado.estado !== "activo") {
      return { fallo: { status: 404, mensaje: "Empleado no encontrado" } };
    }
  }

  return { servicio };
};

// GET /api/appointments/availability  (público)
const disponibilidad = asyncHandler(async (req, res) => {
  const { servicio_id, fecha, empleado_id } = req.consulta;

  const { servicio, fallo } = await verificarServicioYEmpleado(
    servicio_id,
    empleado_id
  );
  if (fallo) return error(res, fallo.status, fallo.mensaje);

  const motivo = Reservas.motivoFechaNoReservable(fecha);
  if (motivo) return error(res, 400, motivo);

  const horarios = await Reservas.calcularDisponibilidad({
    duracion: servicio.duracion,
    fecha,
    empleadoId: empleado_id,
  });

  exito(
    res,
    {
      fecha,
      servicio: {
        id: servicio.id,
        nombre: servicio.nombre,
        duracion: servicio.duracion,
      },
      horarios,
    },
    "Disponibilidad obtenida"
  );
});

// POST /api/appointments  (usuario con sesión)
const crear = asyncHandler(async (req, res) => {
  const { servicio_id, empleado_id, fecha, hora_inicio, observaciones } =
    req.body;

  const { servicio, fallo } = await verificarServicioYEmpleado(
    servicio_id,
    empleado_id
  );
  if (fallo) return error(res, fallo.status, fallo.mensaje);

  const motivo = Reservas.motivoFechaNoReservable(fecha);
  if (motivo) return error(res, 400, motivo);

  const resultado = await Reservas.crearReserva({
    usuarioId: req.usuario.id,
    servicio,
    empleadoId: empleado_id,
    fecha,
    horaInicio: hora_inicio,
    observaciones,
  });
  if (!resultado.ok) return error(res, resultado.status, resultado.mensaje);

  const cita = await Reserva.obtenerPorId(resultado.id);
  exito(res, cita, "Reserva registrada correctamente", 201);
});

// GET /api/appointments/mine  (citas de quien tiene la sesión)
const misCitas = asyncHandler(async (req, res) => {
  const citas = await Reserva.listarPorUsuario(req.usuario.id);
  exito(res, citas, "Citas obtenidas");
});

// GET /api/appointments  (solo administrador)
const listar = asyncHandler(async (req, res) => {
  const citas = await Reserva.listar(req.consulta);
  exito(res, citas, "Citas obtenidas");
});

// GET /api/appointments/:id  (administrador o dueña de la cita)
const obtener = asyncHandler(async (req, res) => {
  const cita = await Reserva.obtenerPorId(req.params.id, {
    incluirCliente: esAdmin(req),
  });

  // Si la cita es de otra persona respondemos 404, para no revelar que existe
  if (!cita || (!esAdmin(req) && cita.usuario_id !== req.usuario.id)) {
    return error(res, 404, "Cita no encontrada");
  }
  exito(res, cita, "Cita obtenida");
});

// PUT /api/appointments/:id  (solo administrador: cambia el estado)
const actualizarEstado = asyncHandler(async (req, res) => {
  const cita = await Reserva.obtenerPorId(req.params.id, {
    incluirCliente: true,
  });
  if (!cita) return error(res, 404, "Cita no encontrada");

  const nuevo = req.body.estado;

  if (!TRANSICIONES[cita.estado].includes(nuevo)) {
    return error(
      res,
      409,
      `No se puede pasar una cita de "${cita.estado}" a "${nuevo}"`
    );
  }
  if (nuevo === "completada" && cita.fecha > ahoraLima().fecha) {
    return error(res, 409, "No puedes completar una cita que aún no ha ocurrido");
  }

  await Reserva.actualizarEstado(cita.id, nuevo);

  const actualizada = await Reserva.obtenerPorId(cita.id, {
    incluirCliente: true,
  });
  exito(res, actualizada, MENSAJES_ESTADO[nuevo]);
});

// DELETE /api/appointments/:id  (cancela; no borra el registro)
const cancelar = asyncHandler(async (req, res) => {
  const cita = await Reserva.obtenerPorId(req.params.id, {
    incluirCliente: esAdmin(req),
  });

  if (!cita || (!esAdmin(req) && cita.usuario_id !== req.usuario.id)) {
    return error(res, 404, "Cita no encontrada");
  }
  if (!TRANSICIONES[cita.estado].includes("cancelada")) {
    return error(res, 409, "Esta cita ya no se puede cancelar");
  }

  // Política del salón: la clienta cancela con cierta anticipación
  if (
    !esAdmin(req) &&
    minutosHasta(cita.fecha, cita.hora_inicio) < reglas.HORAS_MIN_CANCELACION * 60
  ) {
    return error(
      res,
      409,
      `Solo puedes cancelar con al menos ${reglas.HORAS_MIN_CANCELACION} horas de anticipación. Comunícate con el salón.`
    );
  }

  await Reserva.actualizarEstado(cita.id, "cancelada");

  const actualizada = await Reserva.obtenerPorId(cita.id, {
    incluirCliente: esAdmin(req),
  });
  exito(res, actualizada, MENSAJES_ESTADO.cancelada);
});

module.exports = {
  disponibilidad,
  crear,
  misCitas,
  listar,
  obtener,
  actualizarEstado,
  cancelar,
};