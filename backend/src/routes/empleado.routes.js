const { Router } = require("express");
const controller = require("../controllers/empleado.controller");
const { validarId, validarEmpleado } = require("../middlewares/validaciones");

const router = Router();

// Públicas (el cliente elige profesional al reservar)
router.get("/", controller.listar);
router.get("/:id", validarId, controller.obtener);

// Solo administrador (Fase 5: aquí se agregará la protección)
router.post("/", validarEmpleado, controller.crear);
router.put("/:id", validarId, validarEmpleado, controller.actualizar);
router.delete("/:id", validarId, controller.desactivar);

module.exports = router;