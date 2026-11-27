// Funciones pequeñas de validación reutilizables

const esTexto = (valor, min, max) =>
  typeof valor === "string" &&
  valor.trim().length >= min &&
  valor.trim().length <= max;

// Convierte a número solo si viene como número o texto no vacío
const aNumero = (valor) => {
  if (typeof valor !== "number" && typeof valor !== "string") return NaN;
  if (String(valor).trim() === "") return NaN;
  return Number(valor);
};

const esNumero = (valor, min, max) => {
  const n = aNumero(valor);
  return Number.isFinite(n) && n >= min && n <= max;
};

const esEntero = (valor, min, max) => {
  const n = aNumero(valor);
  return Number.isInteger(n) && n >= min && n <= max;
};

// Acepta HH:MM o HH:MM:SS
const esHora = (valor) =>
  typeof valor === "string" &&
  /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(valor);

const normalizarHora = (hora) => (hora.length === 5 ? `${hora}:00` : hora);

const esTelefono = (valor) =>
  typeof valor === "string" && /^[0-9+\s-]{6,20}$/.test(valor.trim());

const esCorreo = (valor) =>
  typeof valor === "string" &&
  valor.length <= 120 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());

const esEstado = (valor) => valor === "activo" || valor === "inactivo";

module.exports = {
  esTexto,
  esNumero,
  esEntero,
  esHora,
  normalizarHora,
  esTelefono,
  esCorreo,
  esEstado,
};