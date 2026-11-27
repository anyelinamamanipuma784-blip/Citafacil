const { Router } = require("express");
const controller = require("../controllers/horario.controller");
const { validarId, validarHorario } = require("../middlewares/validaciones");

const router = Router();

router.get("/", controller.listar);

// Solo administrador (Fase 5: aquí se agregará la protección)
router.post("/", validarHorario, controller.crear);
router.put("/:id", validarId, validarHorario, controller.actualizar);
router.delete("/:id", validarId, controller.eliminar);

module.exports = router;