const { Router } = require("express");
const controller = require("../controllers/servicio.controller");
const { autenticar, soloAdmin } = require("../middlewares/auth");
const { validarId, validarServicio } = require("../middlewares/validaciones");

const router = Router();

// Públicas
router.get("/", controller.listar);
router.get("/categories", controller.listarCategorias); // antes de "/:id"
router.get("/:id", validarId, controller.obtener);

// Solo administrador
router.post("/", autenticar, soloAdmin, validarServicio, controller.crear);
router.put(
  "/:id",
  autenticar,
  soloAdmin,
  validarId,
  validarServicio,
  controller.actualizar
);
router.delete("/:id", autenticar, soloAdmin, validarId, controller.desactivar);

module.exports = router;