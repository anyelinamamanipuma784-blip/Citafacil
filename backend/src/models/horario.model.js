const pool = require("../config/db");

const SELECT_BASE = `
  SELECT h.id, h.empleado_id,
         CONCAT(e.nombre, ' ', e.apellido) AS empleado,
         h.dia_semana, h.hora_inicio, h.hora_fin
  FROM horarios h
  INNER JOIN empleados e ON e.id = h.empleado_id`;

const listar = async ({ empleadoId }) => {
  let sql = SELECT_BASE;
  const params = [];

  if (empleadoId) {
    sql += " WHERE h.empleado_id = ?";
    params.push(empleadoId);
  }
  sql += " ORDER BY h.empleado_id, h.dia_semana, h.hora_inicio";

  const [filas] = await pool.execute(sql, params);
  return filas;
};

const obtenerPorId = async (id) => {
  const [filas] = await pool.execute(`${SELECT_BASE} WHERE h.id = ?`, [id]);
  return filas[0] || null;
};

// ¿El tramo se cruza con otro del mismo empleado y día?
const hayCruce = async ({ empleado_id, dia_semana, hora_inicio, hora_fin }, excluirId = 0) => {
  const [filas] = await pool.execute(
    `SELECT id FROM horarios
     WHERE empleado_id = ? AND dia_semana = ?
       AND hora_inicio < ? AND hora_fin > ?
       AND id <> ?
     LIMIT 1`,
    [empleado_id, dia_semana, hora_fin, hora_inicio, excluirId]
  );
  return filas.length > 0;
};

const crear = async (datos) => {
  const [resultado] = await pool.execute(
    `INSERT INTO horarios (empleado_id, dia_semana, hora_inicio, hora_fin)
     VALUES (?, ?, ?, ?)`,
    [datos.empleado_id, datos.dia_semana, datos.hora_inicio, datos.hora_fin]
  );
  return obtenerPorId(resultado.insertId);
};

const actualizar = async (id, datos) => {
  await pool.execute(
    `UPDATE horarios
     SET empleado_id = ?, dia_semana = ?, hora_inicio = ?, hora_fin = ?
     WHERE id = ?`,
    [datos.empleado_id, datos.dia_semana, datos.hora_inicio, datos.hora_fin, id]
  );
  return obtenerPorId(id);
};

const eliminar = async (id) => {
  await pool.execute("DELETE FROM horarios WHERE id = ?", [id]);
};

module.exports = { listar, obtenerPorId, hayCruce, crear, actualizar, eliminar };