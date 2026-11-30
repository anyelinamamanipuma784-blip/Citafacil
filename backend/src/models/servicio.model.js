const pool = require("../config/db");

const COLUMNAS =
  "id, nombre, descripcion, categoria, imagen, precio, duracion, estado";

// MySQL devuelve DECIMAL como texto; lo convertimos a número
const formatear = (fila) => ({ ...fila, precio: Number(fila.precio) });

const listar = async ({ categoria, incluirInactivos }) => {
  let sql = `SELECT ${COLUMNAS} FROM servicios WHERE 1 = 1`;
  const params = [];

  if (!incluirInactivos) sql += " AND estado = 'activo'";
  if (categoria) {
    sql += " AND categoria = ?";
    params.push(categoria);
  }
  sql += " ORDER BY categoria, nombre";

  const [filas] = await pool.execute(sql, params);
  return filas.map(formatear);
};

const listarCategorias = async () => {
  const [filas] = await pool.execute(
    "SELECT DISTINCT categoria FROM servicios WHERE estado = 'activo' ORDER BY categoria"
  );
  return filas.map((fila) => fila.categoria);
};

const obtenerPorId = async (id) => {
  const [filas] = await pool.execute(
    `SELECT ${COLUMNAS} FROM servicios WHERE id = ?`,
    [id]
  );
  return filas[0] ? formatear(filas[0]) : null;
};

const crear = async (datos) => {
  const [resultado] = await pool.execute(
    `INSERT INTO servicios
       (nombre, descripcion, categoria, imagen, precio, duracion, estado)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      datos.nombre,
      datos.descripcion,
      datos.categoria,
      datos.imagen ?? null,
      datos.precio,
      datos.duracion,
      datos.estado ?? "activo",
    ]
  );
  return obtenerPorId(resultado.insertId);
};

// COALESCE: si imagen o estado llegan como null, se conserva el valor actual
const actualizar = async (id, datos) => {
  await pool.execute(
    `UPDATE servicios
     SET nombre = ?, descripcion = ?, categoria = ?,
         imagen = COALESCE(?, imagen),
         precio = ?, duracion = ?,
         estado = COALESCE(?, estado)
     WHERE id = ?`,
    [
      datos.nombre,
      datos.descripcion,
      datos.categoria,
      datos.imagen ?? null,
      datos.precio,
      datos.duracion,
      datos.estado ?? null,
      id,
    ]
  );
  return obtenerPorId(id);
};

const desactivar = async (id) => {
  await pool.execute("UPDATE servicios SET estado = 'inactivo' WHERE id = ?", [id]);
  return obtenerPorId(id);
};

module.exports = {
  listar,
  listarCategorias,
  obtenerPorId,
  crear,
  actualizar,
  desactivar,
};