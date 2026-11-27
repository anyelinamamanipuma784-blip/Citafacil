const { Router } = require("express");
const controller = require("../controllers/cliente.controller");
const {
  autenticar,
  soloAdmin,
  propietarioOAdmin,
} = require("../middlewares/auth");
const { validarId } = require("../middlewares/validaciones");
const { validarPerfil } = require("../middlewares/validacionesAuth");

const router = Router();

// Solo administrador
router.get("/", autenticar, soloAdmin, controller.listar);

// Administrador o el propio cliente
router.get("/:id", autenticar, validarId, propietarioOAdmin, controller.obtener);
router.put(
  "/:id",
  autenticar,
  validarId,
  propietarioOAdmin,
  validarPerfil,
  controller.actualizar
);

module.exports = router;