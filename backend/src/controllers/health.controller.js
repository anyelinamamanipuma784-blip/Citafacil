const pool = require("../config/db");

// Comprueba que la API está activa
const verificarEstado = (req, res) => {
  res.status(200).json({
    ok: true,
    mensaje: "API de Maison Dorée funcionando",
    fecha: new Date().toISOString(),
  });
};

// Comprueba la conexión con MySQL usando una consulta parametrizada
const verificarBaseDatos = async (req, res) => {
  try {
    const [filas] = await pool.execute(
      "SELECT COUNT(*) AS total FROM servicios WHERE estado = ?",
      ["activo"]
    );

    res.status(200).json({
      ok: true,
      mensaje: "Conexión a MySQL correcta",
      serviciosActivos: filas[0].total,
    });
  } catch (error) {
    console.error("Error de base de datos:", error.message);
    res.status(500).json({
      ok: false,
      mensaje: "No se pudo conectar con la base de datos",
    });
  }
};

module.exports = { verificarEstado, verificarBaseDatos };