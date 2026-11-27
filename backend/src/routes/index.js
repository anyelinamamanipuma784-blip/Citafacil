// Punto central donde se registran las rutas de todos los módulos
const { Router } = require("express");
const healthRoutes = require("./health.routes");

const router = Router();

router.use("/health", healthRoutes);

module.exports = router;