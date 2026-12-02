import { pedirApi } from "./http";

export function obtenerDisponibilidad({ servicioId, empleadoId, fecha }) {
  const params = new URLSearchParams({ servicio_id: servicioId, fecha });
  if (empleadoId) params.set("empleado_id", empleadoId);
  return pedirApi(`appointments/availability?${params}`);
}

export const crearReserva = (datos) =>
  pedirApi("appointments", { method: "POST", json: datos });

// Cancelar (la clienta con 2 h de aviso; la administradora siempre)
export const cancelarCita = (id) =>
  pedirApi(`appointments/${id}`, { method: "DELETE" });

// Solo administradora: "confirmada" o "completada"
export const cambiarEstadoCita = (id, estado) =>
  pedirApi(`appointments/${id}`, { method: "PUT", json: { estado } });