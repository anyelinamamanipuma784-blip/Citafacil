const crypto = require("crypto");
const bcrypt = require("bcrypt");
const config = require("../config/env");
const Usuario = require("../models/usuario.model");
const asyncHandler = require("../utils/asyncHandler");
const { generarToken } = require("../utils/jwt");
const { exito, error } = require("../utils/respuestas");

// Hash de relleno: se compara cuando el correo no existe, para que el
// tiempo de respuesta no delate qué correos están registrados
const HASH_FALSO = bcrypt.hashSync("contraseña-de-relleno", config.bcryptRounds);

const register = asyncHandler(async (req, res) => {
  const { nombre, apellido, correo, telefono, password } = req.body;

  const existente = await Usuario.buscarPorCorreo(correo);
  if (existente) {
    return error(res, 409, "Ya existe una cuenta con ese correo");
  }

  const hash = await bcrypt.hash(password, config.bcryptRounds);

  let usuario;
  try {
    usuario = await Usuario.crear({
      nombre,
      apellido,
      correo,
      telefono,
      password: hash,
      rol: "cliente", // siempre cliente
    });
  } catch (err) {
    // Dos registros simultáneos con el mismo correo
    if (err.code === "ER_DUP_ENTRY") {
      return error(res, 409, "Ya existe una cuenta con ese correo");
    }
    throw err;
  }

  const token = generarToken(usuario);
  exito(res, { token, usuario }, "Cuenta creada correctamente", 201);
});

const login = asyncHandler(async (req, res) => {
  const { correo, password } = req.body;

  const usuario = await Usuario.buscarPorCorreo(correo);
  const coincide = await bcrypt.compare(
    password,
    usuario ? usuario.password : HASH_FALSO
  );

  // Mismo mensaje si falla el correo o la contraseña
  if (!usuario || !coincide) {
    return error(res, 401, "Correo o contraseña incorrectos");
  }

  const { password: _hash, ...usuarioPublico } = usuario;
  const token = generarToken(usuarioPublico);

  exito(res, { token, usuario: usuarioPublico }, "Inicio de sesión correcto");
});

// req.usuario lo dejó listo el middleware autenticar
const profile = (req, res) => {
  exito(res, req.usuario, "Perfil obtenido");
};

// Inicio de sesión con Google. Solo lo llama el servidor de Next.js, después de
// que Google verificó el correo (la ruta está protegida con soloInterno).
const google = asyncHandler(async (req, res) => {
  const { correo, nombre, apellido } = req.body;

  let usuario = await Usuario.buscarPorCorreo(correo);
  let creado = false;

  if (!usuario) {
    // Contraseña aleatoria que nadie conoce: esta cuenta entra solo con Google
    const hash = await bcrypt.hash(
      crypto.randomBytes(32).toString("hex"),
      config.bcryptRounds
    );

    try {
      usuario = await Usuario.crear({
        nombre,
        apellido,
        correo,
        telefono: null,
        password: hash,
        rol: "cliente", // las cuentas nuevas siempre son de cliente
      });
      creado = true;
    } catch (err) {
      // Dos inicios simultáneos con el mismo correo
      if (err.code === "ER_DUP_ENTRY") {
        usuario = await Usuario.buscarPorCorreo(correo);
      } else {
        throw err;
      }
    }
  }

  const { password: _hash, ...usuarioPublico } = usuario;
  const token = generarToken(usuarioPublico);

  exito(
    res,
    { token, usuario: usuarioPublico },
    creado ? "Cuenta creada con Google" : "Inicio de sesión con Google",
    creado ? 201 : 200
  );
});

module.exports = { register, login, profile, google };