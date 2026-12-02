// Fechas en hora de Lima. Las fechas viajan como "AAAA-MM-DD".
const ZONA = "America/Lima";

export const MAX_DIAS_ANTICIPACION = 60; // igual que en el backend

const FORMATO_ISO = new Intl.DateTimeFormat("en-CA", {
  timeZone: ZONA,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export const hoyLima = () => FORMATO_ISO.format(new Date());

export function sumarDias(fecha, dias) {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

// "miércoles, 2 de diciembre de 2026"
export function formatearFecha(fecha) {
  return new Date(`${fecha}T12:00:00Z`).toLocaleDateString("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// "2 dic 2026"
export function formatearFechaCorta(fecha) {
  return new Date(`${fecha}T12:00:00Z`).toLocaleDateString("es-PE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}