// Arranca el servidor
const app = require("./app");
const config = require("./config/env");

app.listen(config.port, () => {
  console.log(`Servidor Maison Dorée en http://localhost:${config.port}`);
});