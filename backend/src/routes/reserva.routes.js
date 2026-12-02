const { Router } = require("express");
const controller = require("../controllers/reserva.controller");
const { autenticar, soloAdmin } = require("../middlewares/auth");
const { validarId } = require("../middlewares/validaciones");
const {
  validarDisponibilidad,
  validarCita,
  validarEstadoCita,
  validarFiltroCitas,
} = require("../middlewares/validacionesReservas");

const router = Router();

// Las rutas fijas van antes de "/:id"
router.get("/availability", validarDisponibilidad, controller.disponibilidad);
router.get("/mine", autenticar, controller.misCitas);

router.get("/", autenticar, soloAdmin, validarFiltroCitas, controller.listar);
router.post("/", autenticar, validarCita, controller.crear);

router.get("/:id", autenticar, validarId, controller.obtener);
router.put(
  "/:id",
  autenticar,
  soloAdmin,
  validarId,
  validarEstadoCita,
  controller.actualizarEstado
);
router.delete("/:id", autenticar, validarId, controller.cancelar);

module.exports = router;