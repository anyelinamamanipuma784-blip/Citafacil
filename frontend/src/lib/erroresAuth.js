// Mensaje para el aviso que se muestra en login y registro cuando falla Google
export function mensajeErrorGoogle(codigo) {
  if (!codigo || typeof codigo !== "string") return null;

  if (codigo === "AccessDenied") {
    return "Google no pudo verificar tu correo. Prueba con otra cuenta o inicia sesión con tu correo y contraseña.";
  }
  return "No pudimos iniciar sesión con Google. Inténtalo de nuevo en unos minutos.";
}