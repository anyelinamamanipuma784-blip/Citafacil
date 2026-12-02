// Ejecuta archivos .sql contra la base configurada en las variables DB_*.
// Uso: npm run importar-sql -- database/citafacil_db.sql database/02_agregar_imagen_servicios.sql
const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");
const config = require("../config/env");

async function importar() {
  const archivos = process.argv.slice(2);
  if (archivos.length === 0) {
    throw new Error("Indica al menos un archivo .sql");
  }
  if (!/^[A-Za-z0-9_]+$/.test(config.db.name)) {
    throw new Error("DB_NAME solo puede tener letras, números y guion bajo");
  }

  const conexion = await mysql.createConnection({
    host: config.db.host,
    port: config.db.port,
    user: config.db.user,
    password: config.db.password,
    multipleStatements: true,
    ssl: config.db.ssl
      ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
      : undefined,
  });

  try {
    await conexion.query(
      `CREATE DATABASE IF NOT EXISTS \`${config.db.name}\` CHARACTER SET utf8mb4`
    );
    await conexion.query(`USE \`${config.db.name}\``);

    for (const archivo of archivos) {
      let sql = await fs.promises.readFile(path.resolve(archivo), "utf8");

      // La base ya está elegida: se quitan CREATE DATABASE y USE del script
      sql = sql
        .replace(/^\s*CREATE DATABASE[^;]*;/gim, "")
        .replace(/^\s*USE\s+[^;]*;/gim, "");

      await conexion.query(sql);
      console.log(`Importado: ${archivo}`);
    }
  } finally {
    await conexion.end();
  }
}

importar().catch((err) => {
  console.error("No se pudo importar:", err.message);
  process.exitCode = 1;
});