const pool = require("../config/db");
const Reserva = require("../models/reserva.model");
const reglas = require("../config/reglas");
const {
  ahoraLima,
  sumarDias,
  diaSemana,
  aMinutos,
  aHora,
  aHoraSQL,
} = require("../utils/fechas");

// Devuelve el motivo si la fecha no se puede reservar, o null si está bien
const motivoFechaNoReservable = (fecha) => {
  const hoy = ahoraLima().fecha;

  if (fecha < hoy) return "No puedes reservar en una fecha pasada";
  if (fecha > sumarDias(hoy, reglas.MAX_DIAS_ANTICIPACION)) {
    return `Solo puedes reservar con hasta ${reglas.MAX_DIAS_ANTICIPACION} días de anticipación`;
  }
  return null;
};

// Calcula los turnos libres de un día para un servicio de cierta duración.
// Devuelve: [{ hora_inicio: "09:00", hora_fin: "09:45", empleado_ids: [1, 2] }, ...]
const calcularDisponibilidad = async ({ duracion, fecha, empleadoId }) => {
  const [horarios, ocupadas] = await Promise.all([
    Reserva.horariosDelDia(diaSemana(fecha), empleadoId),
    Reserva.ocupadasDelDia(fecha, empleadoId),
  ]);

  // Para hoy, no se ofrecen horas que ya pasaron ni las muy cercanas
  const ahora = ahoraLima();
  const minimo = fecha === ahora.fecha ? ahora.minutos + reglas.MARGEN_MINUTOS : 0;

  const ocupadasMin = ocupadas.map((o) => ({
    empleado_id: o.empleado_id,
    inicio: aMinutos(o.hora_inicio),
    fin: aMinutos(o.hora_fin),
  }));

  const huecos = new Map(); // minuto de inicio -> empleados libres

  for (const tramo of horarios) {
    const desde = aMinutos(tramo.hora_inicio);
    const hasta = aMinutos(tramo.hora_fin);

    // La cita debe terminar antes de que acabe el tramo de trabajo
    for (let t = desde; t + duracion <= hasta; t += reglas.PASO_MINUTOS) {
      if (t < minimo) continue;

      const choca = ocupadasMin.some(
        (o) =>
          o.empleado_id === tramo.empleado_id &&
          o.inicio < t + duracion &&
          o.fin > t
      );
      if (choca) continue;

      if (!huecos.has(t)) huecos.set(t, new Set());
      huecos.get(t).add(tramo.empleado_id);
    }
  }

  return [...huecos.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([t, ids]) => ({
      hora_inicio: aHora(t),
      hora_fin: aHora(t + duracion),
      empleado_ids: [...ids],
    }));
};

// Crea la reserva. Devuelve { ok: true, id } o { ok: false, status, mensaje }
const crearReserva = async ({
  usuarioId,
  servicio,
  empleadoId,
  fecha,
  horaInicio,
  observaciones,
}) => {
  const inicio = aMinutos(horaInicio);
  const fin = inicio + servicio.duracion;

  // 1) El turno pedido debe estar entre los turnos libres calculados
  const huecos = await calcularDisponibilidad({
    duracion: servicio.duracion,
    fecha,
    empleadoId,
  });
  const hueco = huecos.find((h) => h.hora_inicio === aHora(inicio));

  if (!hueco) {
    return {
      ok: false,
      status: 409,
      mensaje: "Ese horario ya no está disponible. Elige otro.",
    };
  }

  // 2) Se prueba con cada profesional libre. La transacción con bloqueo evita
  //    que dos clientas se queden con el mismo turno al mismo tiempo.
  const conexion = await pool.getConnection();
  try {
    for (const candidato of hueco.empleado_ids) {
      await conexion.beginTransaction();
      await Reserva.bloquearEmpleado(conexion, candidato);

      const yaTieneCita = await Reserva.hayCruceUsuario(
        conexion,
        usuarioId,
        fecha,
        aHoraSQL(inicio),
        aHoraSQL(fin)
      );
      if (yaTieneCita) {
        await conexion.rollback();
        return {
          ok: false,
          status: 409,
          mensaje: "Ya tienes otra cita en ese horario",
        };
      }

      const ocupado = await Reserva.hayCruceEmpleado(
        conexion,
        candidato,
        fecha,
        aHoraSQL(inicio),
        aHoraSQL(fin)
      );
      if (ocupado) {
        await conexion.rollback();
        continue; // alguien la tomó hace un instante; probamos con la siguiente
      }

      const id = await Reserva.crear(conexion, {
        usuario_id: usuarioId,
        servicio_id: servicio.id,
        empleado_id: candidato,
        fecha,
        hora_inicio: aHoraSQL(inicio),
        hora_fin: aHoraSQL(fin),
        observaciones,
      });
      await conexion.commit();
      return { ok: true, id };
    }

    return {
      ok: false,
      status: 409,
      mensaje: "Ese horario se acaba de ocupar. Elige otro.",
    };
  } catch (err) {
    await conexion.rollback().catch(() => {});
    throw err;
  } finally {
    conexion.release();
  }
};

module.exports = {
  motivoFechaNoReservable,
  calcularDisponibilidad,
  crearReserva,
};