// Punto central donde se registran las rutas de todos los módulos
const { Router } = require("express");
const healthRoutes = require("./health.routes");
const authRoutes = require("./auth.routes");
const clienteRoutes = require("./cliente.routes");
const servicioRoutes = require("./servicio.routes");
const empleadoRoutes = require("./empleado.routes");
const horarioRoutes = require("./horario.routes");
const configuracionRoutes = require("./configuracion.routes");
const subidaRoutes = require("./subida.routes");
const reservaRoutes = require("./reserva.routes");

const router = Router();

router.use("/health", healthRoutes);
router.use("/auth", authRoutes);
router.use("/clients", clienteRoutes);
router.use("/services", servicioRoutes);
router.use("/employees", empleadoRoutes);
router.use("/schedules", horarioRoutes);
router.use("/settings", configuracionRoutes);
router.use("/uploads", subidaRoutes);
router.use("/appointments", reservaRoutes);

module.exports = router;