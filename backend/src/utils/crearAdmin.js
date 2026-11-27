// Script de un solo uso: crea el usuario administrador a partir del .env
// Ejecutar con: npm run crear-admin
const bcrypt = require("bcrypt");
const config = require("../config/env"); // también carga el .env
const pool = require("../config/db");
const Usuario = require("../models/usuario.model");
const { esCorreo } = require("./validadores");

const crearAdmin = async () => {
  const correo = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  const nombre = (process.env.ADMIN_NOMBRE || "Administradora").trim();
  const apellido = (process.env.ADMIN_APELLIDO || "Maison Dorée").trim();

  if (!esCorreo(correo)) {
    throw new Error("ADMIN_EMAIL no está definido o no es un correo válido.");
  }
  if (
    password.length < 8 ||
    Buffer.byteLength(password, "utf8") > 72 ||
    !/[A-Za-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    throw new Error(
      "ADMIN_PASSWORD debe tener entre 8 y 72 caracteres, con al menos una letra y un número."
    );
  }

  const existente = await Usuario.buscarPorCorreo(correo);
  if (existente) {
    console.log(`Ya existe un usuario con el correo ${correo}. No se hizo nada.`);
    return;
  }

  const hash = await bcrypt.hash(password, config.bcryptRounds);
  const admin = await Usuario.crear({
    nombre,
    apellido,
    correo,
    telefono: null,
    password: hash,
    rol: "administrador",
  });

  console.log(`Administrador creado: ${admin.correo} (id ${admin.id})`);
  console.log("Ahora borra ADMIN_PASSWORD de tu archivo .env.");
};

crearAdmin()
  .catch((err) => {
    console.error("No se pudo crear el administrador:", err.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());