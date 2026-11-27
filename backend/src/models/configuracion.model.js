const pool = require("../config/db");

const COLUMNAS =
  "id, nombre_salon, direccion, telefono, correo, horario_atencion";

// El salón es único: trabajamos siempre con la primera fila
const obtener = async () => {
  const [filas] = await pool.execute(
    `SELECT ${COLUMNAS} FROM configuracion ORDER BY id LIMIT 1`
  );
  return filas[0] || null;
};

const actualizar = async (id, datos) => {
  await pool.execute(
    `UPDATE configuracion
     SET nombre_salon = ?, direccion = ?, telefono = ?, correo = ?, horario_atencion = ?
     WHERE id = ?`,
    [
      datos.nombre_salon,
      datos.direccion,
      datos.telefono,
      datos.correo,
      datos.horario_atencion,
      id,
    ]
  );
  return obtener();
};

module.exports = { obtener, actualizar };