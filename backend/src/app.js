// Configura la aplicación Express (middlewares y rutas)
const express = require("express");
const cors = require("cors");
const config = require("./config/env");
const routes = require("./routes");

const app = express();

app.use(cors({ origin: config.frontendUrl }));
app.use(express.json());

app.use("/api", routes);

// Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: "Ruta no encontrada" });
});

// Manejo general de errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ ok: false, mensaje: "Error interno del servidor" });
});

module.exports = app;