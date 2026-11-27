const { Router } = require("express");
const controller = require("../controllers/horario.controller");
const { autenticar, soloAdmin } = require("../middlewares/auth");
const { validarId, validarHorario } = require("../middlewares/validaciones");

const router = Router();

router.get("/", controller.listar);

// Solo administrador
router.post("/", autenticar, soloAdmin, validarHorario, controller.crear);
router.put(
  "/:id",
  autenticar,
  soloAdmin,
  validarId,
  validarHorario,
  controller.actualizar
);
router.delete("/:id", autenticar, soloAdmin, validarId, controller.eliminar);

module.exports = router;