// Configura la aplicación Express (middlewares y rutas)
const express = require("express");
const cors = require("cors");
const config = require("./config/env");
const routes = require("./routes");
const { RUTA_SUBIDAS } = require("./utils/archivos");

const app = express();

app.use(cors({ origin: config.frontendUrl }));
app.use(express.json());

// Imágenes subidas por la administradora, accesibles en /uploads/...
app.use(
  "/uploads",
  express.static(RUTA_SUBIDAS, {
    index: false,
    maxAge: "7d",
    setHeaders: (res) => res.setHeader("X-Content-Type-Options", "nosniff"),
  })
);

app.use("/api", routes);

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: "Ruta no encontrada" });
});

// Manejo general de errores
app.use((err, req, res, next) => {
  // JSON mal formado en el cuerpo de la petición
  if (err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ ok: false, mensaje: "El cuerpo de la petición no es un JSON válido" });
  }

  console.error(err);
  res.status(500).json({ ok: false, mensaje: "Error interno del servidor" });
});

module.exports = app;