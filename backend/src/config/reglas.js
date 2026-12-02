// Reglas de negocio del sistema de reservas. Cámbialas aquí si hace falta.
module.exports = {
  PASO_MINUTOS: 30, // los turnos se ofrecen cada 30 minutos
  MARGEN_MINUTOS: 30, // para hoy: mínimo de anticipación en minutos
  MAX_DIAS_ANTICIPACION: 60, // hasta cuántos días adelante se puede reservar
  HORAS_MIN_CANCELACION: 2, // la clienta cancela con al menos estas horas de aviso
};