const { Router } = require("express");
const controller = require("../controllers/configuracion.controller");
const { autenticar, soloAdmin } = require("../middlewares/auth");
const { validarConfiguracion } = require("../middlewares/validaciones");

const router = Router();

router.get("/", controller.obtener);

// Solo administrador
router.put(
  "/",
  autenticar,
  soloAdmin,
  validarConfiguracion,
  controller.actualizar
);

module.exports = router;