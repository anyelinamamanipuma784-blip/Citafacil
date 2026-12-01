const { Router } = require("express");
const controller = require("../controllers/subida.controller");
const { autenticar, soloAdmin } = require("../middlewares/auth");
const { subirImagenServicio } = require("../middlewares/subida");

const router = Router();

// Primero se verifica quién es, y recién después se recibe el archivo
router.post(
  "/services",
  autenticar,
  soloAdmin,
  subirImagenServicio,
  controller.imagenServicio
);

module.exports = router;