import { pedirApi } from "./http";

// Empleados
export const listarEmpleados = () => pedirApi("employees?incluirInactivos=true");
export const crearEmpleado = (datos) =>
  pedirApi("employees", { method: "POST", json: datos });
export const actualizarEmpleado = (id, datos) =>
  pedirApi(`employees/${id}`, { method: "PUT", json: datos });
export const desactivarEmpleado = (id) =>
  pedirApi(`employees/${id}`, { method: "DELETE" });

// Horarios
export const listarHorarios = () => pedirApi("schedules");
export const crearHorario = (datos) =>
  pedirApi("schedules", { method: "POST", json: datos });
export const actualizarHorario = (id, datos) =>
  pedirApi(`schedules/${id}`, { method: "PUT", json: datos });
export const eliminarHorario = (id) =>
  pedirApi(`schedules/${id}`, { method: "DELETE" });

// Configuración del salón y perfil
export const guardarConfiguracion = (datos) =>
  pedirApi("settings", { method: "PUT", json: datos });
export const actualizarPerfil = (id, datos) =>
  pedirApi(`clients/${id}`, { method: "PUT", json: datos });