const pool = require("../config/db");

const COLUMNAS = "id, nombre, apellido, telefono, especialidad, estado";

const listar = async ({ incluirInactivos }) => {
  let sql = `SELECT ${COLUMNAS} FROM empleados`;
  if (!incluirInactivos) sql += " WHERE estado = 'activo'";
  sql += " ORDER BY nombre, apellido";

  const [filas] = await pool.execute(sql);
  return filas;
};

const obtenerPorId = async (id) => {
  const [filas] = await pool.execute(
    `SELECT ${COLUMNAS} FROM empleados WHERE id = ?`,
    [id]
  );
  return filas[0] || null;
};

const crear = async (datos) => {
  const [resultado] = await pool.execute(
    `INSERT INTO empleados (nombre, apellido, telefono, especialidad, estado)
     VALUES (?, ?, ?, ?, ?)`,
    [
      datos.nombre,
      datos.apellido,
      datos.telefono,
      datos.especialidad,
      datos.estado ?? "activo",
    ]
  );
  return obtenerPorId(resultado.insertId);
};

const actualizar = async (id, datos) => {
  await pool.execute(
    `UPDATE empleados
     SET nombre = ?, apellido = ?, telefono = ?, especialidad = ?,
         estado = COALESCE(?, estado)
     WHERE id = ?`,
    [
      datos.nombre,
      datos.apellido,
      datos.telefono,
      datos.especialidad,
      datos.estado,
      id,
    ]
  );
  return obtenerPorId(id);
};

const desactivar = async (id) => {
  await pool.execute("UPDATE empleados SET estado = 'inactivo' WHERE id = ?", [id]);
  return obtenerPorId(id);
};

module.exports = { listar, obtenerPorId, crear, actualizar, desactivar };