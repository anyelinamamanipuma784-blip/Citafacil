const pool = require("../config/db");

// Columnas que se pueden devolver al cliente (nunca el password)
const COLUMNAS_PUBLICAS =
  "id, nombre, apellido, correo, telefono, rol, fecha_registro";

// Incluye el hash: solo se usa internamente para el login
const buscarPorCorreo = async (correo) => {
  const [filas] = await pool.execute(
    `SELECT ${COLUMNAS_PUBLICAS}, password FROM usuarios WHERE correo = ?`,
    [correo]
  );
  return filas[0] || null;
};

const obtenerPorId = async (id) => {
  const [filas] = await pool.execute(
    `SELECT ${COLUMNAS_PUBLICAS} FROM usuarios WHERE id = ?`,
    [id]
  );
  return filas[0] || null;
};

const crear = async ({ nombre, apellido, correo, telefono, password, rol }) => {
  const [resultado] = await pool.execute(
    `INSERT INTO usuarios (nombre, apellido, correo, telefono, password, rol)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [nombre, apellido, correo, telefono, password, rol || "cliente"]
  );
  return obtenerPorId(resultado.insertId);
};

const listarClientes = async () => {
  const [filas] = await pool.execute(
    `SELECT ${COLUMNAS_PUBLICAS} FROM usuarios
     WHERE rol = 'cliente'
     ORDER BY fecha_registro DESC`
  );
  return filas;
};

// El perfil solo permite cambiar nombre, apellido y teléfono
const actualizarPerfil = async (id, { nombre, apellido, telefono }) => {
  await pool.execute(
    "UPDATE usuarios SET nombre = ?, apellido = ?, telefono = ? WHERE id = ?",
    [nombre, apellido, telefono, id]
  );
  return obtenerPorId(id);
};

module.exports = {
  buscarPorCorreo,
  obtenerPorId,
  crear,
  listarClientes,
  actualizarPerfil,
};