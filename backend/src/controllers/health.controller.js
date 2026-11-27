// Controlador de prueba: responde que la API está activa
const verificarEstado = (req, res) => {
  res.status(200).json({
    ok: true,
    mensaje: "API de Maison Dorée funcionando",
    fecha: new Date().toISOString(),
  });
};

module.exports = { verificarEstado };