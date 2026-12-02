// Utilidades de fechas y horas. Las fechas viajan como "AAAA-MM-DD"
// y las horas como "HH:MM" (o "HH:MM:SS").
const ZONA = "America/Lima";

const formateador = new Intl.DateTimeFormat("en-CA", {
  timeZone: ZONA,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// Fecha y hora actuales en Lima: { fecha: "2026-12-02", minutos: 615 }
const ahoraLima = () => {
  const partes = Object.fromEntries(
    formateador.formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  return {
    fecha: `${partes.year}-${partes.month}-${partes.day}`,
    minutos: Number(partes.hour) * 60 + Number(partes.minute),
  };
};

// Comprueba formato y que la fecha exista de verdad (rechaza 2026-02-31)
const esFechaValida = (valor) => {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return false;
  }
  const d = new Date(`${valor}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === valor;
};

const sumarDias = (fecha, dias) => {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
};

// 1 = lunes ... 7 = domingo (igual que la columna dia_semana)
const diaSemana = (fecha) => {
  const n = new Date(`${fecha}T00:00:00Z`).getUTCDay();
  return n === 0 ? 7 : n;
};

const aMinutos = (hora) => {
  const [h, m] = hora.split(":");
  return Number(h) * 60 + Number(m);
};

const aHora = (minutos) =>
  `${String(Math.floor(minutos / 60)).padStart(2, "0")}:${String(
    minutos % 60
  ).padStart(2, "0")}`;

const aHoraSQL = (minutos) => `${aHora(minutos)}:00`;

const marca = (fecha, minutos) =>
  Date.parse(`${fecha}T00:00:00Z`) + minutos * 60000;

// Minutos que faltan desde ahora (hora de Lima) hasta una fecha y hora.
// Negativo si ya pasó.
const minutosHasta = (fecha, hora) => {
  const ahora = ahoraLima();
  return (marca(fecha, aMinutos(hora)) - marca(ahora.fecha, ahora.minutos)) / 60000;
};

module.exports = {
  ahoraLima,
  esFechaValida,
  sumarDias,
  diaSemana,
  aMinutos,
  aHora,
  aHoraSQL,
  minutosHasta,
};