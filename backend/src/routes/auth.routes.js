const { Router } = require("express");
const controller = require("../controllers/auth.controller");
const { autenticar } = require("../middlewares/auth");
const { soloInterno } = require("../middlewares/interno");
const {
  validarRegistro,
  validarLogin,
} = require("../middlewares/validacionesAuth");
const { validarGoogle } = require("../middlewares/validacionesGoogle");

const router = Router();

router.post("/register", validarRegistro, controller.register);
router.post("/login", validarLogin, controller.login);
router.get("/profile", autenticar, controller.profile);

// Solo el servidor de Next.js puede llamarla (lleva el secreto compartido)
router.post("/google", soloInterno, validarGoogle, controller.google);

module.exports = router;