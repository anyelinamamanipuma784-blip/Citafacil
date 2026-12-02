// Carga las variables del archivo .env y las exporta en un solo objeto
require("dotenv").config();

const config = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  db: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    name: process.env.DB_NAME || "citafacil_db",
    // En la nube (TiDB) la conexión debe ir cifrada con TLS
    ssl: process.env.DB_SSL === "true",
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS) || 10,
  // Secreto compartido entre el servidor de Next.js y este backend
  internalSecret: process.env.INTERNAL_API_SECRET,
};

// Sin un secreto robusto no arrancamos: sería un hueco de seguridad
if (!config.jwt.secret || config.jwt.secret.length < 32) {
  throw new Error(
    "Falta JWT_SECRET en el archivo .env (mínimo 32 caracteres)."
  );
}

module.exports = config;