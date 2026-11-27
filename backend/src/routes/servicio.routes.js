const { Router } = require("express");
const controller = require("../controllers/servicio.controller");
const { validarId, validarServicio } = require("../middlewares/validaciones");

const router = Router();

// Públicas
router.get("/", controller.listar);
router.get("/categories", controller.listarCategorias); // antes de "/:id"
router.get("/:id", validarId, controller.obtener);

// Solo administrador (Fase 5: aquí se agregará la protección)
router.post("/", validarServicio, controller.crear);
router.put("/:id", validarId, validarServicio, controller.actualizar);
router.delete("/:id", validarId, controller.desactivar);

module.exports = router;