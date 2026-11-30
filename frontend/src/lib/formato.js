// Precios en soles peruanos (S/ 35.00)
const formatoMoneda = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
});

export const formatearPrecio = (valor) => formatoMoneda.format(Number(valor));

// 45 -> "45 min", 60 -> "1 h", 75 -> "1 h 15 min"
export function formatearDuracion(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;

  if (horas === 0) return `${resto} min`;
  if (resto === 0) return `${horas} h`;
  return `${horas} h ${resto} min`;
}