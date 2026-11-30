const { Router } = require("express");
const controller = require("../controllers/empleado.controller");
const {
  autenticar,
  autenticarOpcional,
  soloAdmin,
} = require("../middlewares/auth");
const { validarId, validarEmpleado } = require("../middlewares/validaciones");

const router = Router();

// Públicas (el cliente elige profesional al reservar)
router.get("/", autenticarOpcional, controller.listar);
router.get("/:id", autenticarOpcional, validarId, controller.obtener);

// Solo administrador
router.post("/", autenticar, soloAdmin, validarEmpleado, controller.crear);
router.put(
  "/:id",
  autenticar,
  soloAdmin,
  validarId,
  validarEmpleado,
  controller.actualizar
);
router.delete("/:id", autenticar, soloAdmin, validarId, controller.desactivar);

module.exports = router;