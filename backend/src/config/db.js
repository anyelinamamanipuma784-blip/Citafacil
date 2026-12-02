// Pool de conexiones a MySQL con mysql2 (versión con promesas)
const mysql = require("mysql2/promise");
const config = require("./env");

const pool = mysql.createPool({
  host: config.db.host,
  port: config.db.port,
  user: config.db.user,
  password: config.db.password,
  database: config.db.name,
  waitForConnections: true,
  connectionLimit: 10,
  charset: "utf8mb4",
  // Devuelve DATE y TIME como texto ("2026-12-01") para evitar
  // desfases de zona horaria al manejar fechas de reservas
  dateStrings: true,
  // Conexión cifrada cuando la base está en la nube (DB_SSL=true)
  ssl: config.db.ssl
    ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
    : undefined,
});

module.exports = pool;