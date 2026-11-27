const { Router } = require("express");
const {
  verificarEstado,
  verificarBaseDatos,
} = require("../controllers/health.controller");

const router = Router();

router.get("/", verificarEstado);
router.get("/db", verificarBaseDatos);

module.exports = router;