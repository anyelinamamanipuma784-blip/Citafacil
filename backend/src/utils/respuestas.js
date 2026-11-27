// Formato uniforme de respuestas JSON de toda la API
const exito = (res, datos = null, mensaje = "OK", status = 200) =>
  res.status(status).json({ ok: true, mensaje, datos });

const error = (res, status, mensaje, errores = null) =>
  res.status(status).json({
    ok: false,
    mensaje,
    ...(errores && { errores }),
  });

module.exports = { exito, error };