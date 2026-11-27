const { Router } = require("express");
const controller = require("../controllers/auth.controller");
const { autenticar } = require("../middlewares/auth");
const {
  validarRegistro,
  validarLogin,
} = require("../middlewares/validacionesAuth");

const router = Router();

router.post("/register", validarRegistro, controller.register);
router.post("/login", validarLogin, controller.login);
router.get("/profile", autenticar, controller.profile);

module.exports = router;