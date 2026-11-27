// Envuelve los controladores async para que cualquier error llegue
// al manejador general de errores sin repetir try/catch en cada uno
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;