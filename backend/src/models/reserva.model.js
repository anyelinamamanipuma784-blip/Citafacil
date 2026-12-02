const pool = require("../config/db");

const SELECT_COMPLETO = `
  SELECT r.id, r.usuario_id, r.servicio_id, r.empleado_id, r.fecha,
         r.hora_inicio, r.hora_fin, r.estado, r.observaciones,
         s.nombre AS servicio, s.precio AS precio, s.duracion AS duracion,
         CONCAT(e.nombre, ' ', e.apellido) AS empleado,
         CONCAT(u.nombre, ' ', u.apellido) AS cliente,
         u.correo AS cliente_correo, u.telefono AS cliente_telefono
  FROM reservas r
  INNER JOIN servicios s ON s.id = r.servicio_id
  INNER JOIN empleados e ON e.id = r.empleado_id
  INNER JOIN usuarios u ON u.id = r.usuario_id`;

// Horas como "09:30" y precio como número. Los datos del cliente
// solo se incluyen cuando los pide la administradora.
const formatear = (fila, { incluirCliente = false } = {}) => {
  const cita = {
    id: fila.id,
    usuario_id: fila.usuario_id,
    servicio_id: fila.servicio_id,
    empleado_id: fila.empleado_id,
    fecha: fila.fecha,
    hora_inicio: fila.hora_inicio.slice(0, 5),
    hora_fin: fila.hora_fin.slice(0, 5),
    estado: fila.estado,
    observaciones: fila.observaciones,
    servicio: fila.servicio,
    precio: Number(fila.precio),
    duracion: fila.duracion,
    empleado: fila.empleado,
  };

  if (incluirCliente) {
    cita.cliente = fila.cliente;
    cita.cliente_correo = fila.cliente_correo;
    cita.cliente_telefono = fila.cliente_telefono;
  }
  return cita;
};

// Tramos de trabajo de los empleados activos en un día de la semana
const horariosDelDia = async (dia, empleadoId) => {
  let sql = `SELECT h.empleado_id, h.hora_inicio, h.hora_fin
             FROM horarios h
             INNER JOIN empleados e ON e.id = h.empleado_id
             WHERE e.estado = 'activo' AND h.dia_semana = ?`;
  const params = [dia];

  if (empleadoId) {
    sql += " AND h.empleado_id = ?";
    params.push(empleadoId);
  }
  sql += " ORDER BY h.empleado_id, h.hora_inicio";

  const [filas] = await pool.execute(sql, params);
  return filas;
};

// Citas de una fecha que ocupan tiempo (todas menos las canceladas)
const ocupadasDelDia = async (fecha, empleadoId) => {
  let sql = `SELECT empleado_id, hora_inicio, hora_fin
             FROM reservas
             WHERE fecha = ? AND estado <> 'cancelada'`;
  const params = [fecha];

  if (empleadoId) {
    sql += " AND empleado_id = ?";
    params.push(empleadoId);
  }

  const [filas] = await pool.execute(sql, params);
  return filas;
};

// --- Funciones que se usan dentro de una transacción (reciben la conexión) ---

// Bloquea la fila del empleado: las reservas del mismo empleado se atienden una a una
const bloquearEmpleado = async (conexion, empleadoId) => {
  await conexion.execute("SELECT id FROM empleados WHERE id = ? FOR UPDATE", [
    empleadoId,
  ]);
};

const hayCruceEmpleado = async (conexion, empleadoId, fecha, inicio, fin) => {
  const [filas] = await conexion.execute(
    `SELECT id FROM reservas
     WHERE empleado_id = ? AND fecha = ? AND estado <> 'cancelada'
       AND hora_inicio < ? AND hora_fin > ?
     LIMIT 1`,
    [empleadoId, fecha, fin, inicio]
  );
  return filas.length > 0;
};

const hayCruceUsuario = async (conexion, usuarioId, fecha, inicio, fin) => {
  const [filas] = await conexion.execute(
    `SELECT id FROM reservas
     WHERE usuario_id = ? AND fecha = ? AND estado <> 'cancelada'
       AND hora_inicio < ? AND hora_fin > ?
     LIMIT 1`,
    [usuarioId, fecha, fin, inicio]
  );
  return filas.length > 0;
};

const crear = async (conexion, datos) => {
  const [resultado] = await conexion.execute(
    `INSERT INTO reservas
       (usuario_id, servicio_id, empleado_id, fecha, hora_inicio, hora_fin,
        estado, observaciones)
     VALUES (?, ?, ?, ?, ?, ?, 'pendiente', ?)`,
    [
      datos.usuario_id,
      datos.servicio_id,
      datos.empleado_id,
      datos.fecha,
      datos.hora_inicio,
      datos.hora_fin,
      datos.observaciones,
    ]
  );
  return resultado.insertId;
};

// --- Consultas normales ---

const obtenerPorId = async (id, opciones) => {
  const [filas] = await pool.execute(`${SELECT_COMPLETO} WHERE r.id = ?`, [id]);
  return filas[0] ? formatear(filas[0], opciones) : null;
};

const listarPorUsuario = async (usuarioId) => {
  const [filas] = await pool.execute(
    `${SELECT_COMPLETO} WHERE r.usuario_id = ?
     ORDER BY r.fecha DESC, r.hora_inicio DESC`,
    [usuarioId]
  );
  return filas.map((fila) => formatear(fila));
};

const listar = async ({ fecha, estado }) => {
  let sql = `${SELECT_COMPLETO} WHERE 1 = 1`;
  const params = [];

  if (fecha) {
    sql += " AND r.fecha = ?";
    params.push(fecha);
  }
  if (estado) {
    sql += " AND r.estado = ?";
    params.push(estado);
  }
  sql += " ORDER BY r.fecha DESC, r.hora_inicio DESC LIMIT 500";

  const [filas] = await pool.execute(sql, params);
  return filas.map((fila) => formatear(fila, { incluirCliente: true }));
};

const actualizarEstado = async (id, estado) => {
  await pool.execute("UPDATE reservas SET estado = ? WHERE id = ?", [estado, id]);
};

module.exports = {
  horariosDelDia,
  ocupadasDelDia,
  bloquearEmpleado,
  hayCruceEmpleado,
  hayCruceUsuario,
  crear,
  obtenerPorId,
  listarPorUsuario,
  listar,
  actualizarEstado,
};