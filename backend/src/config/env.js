// Carga las variables del archivo .env y las exporta en un solo objeto
require("dotenv").config();

const config = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
};

module.exports = config;