const { Router } = require("express");
const { verificarEstado } = require("../controllers/health.controller");

const router = Router();

router.get("/", verificarEstado);

module.exports = router;