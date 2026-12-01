// Enlace para llamar desde el celular: tel:+51999999999
export const enlaceTelefono = (telefono) =>
  `tel:${String(telefono).replace(/[^\d+]/g, "")}`;

// Enlace de WhatsApp con el mensaje ya escrito.
// Si el número tiene 9 dígitos se asume Perú y se agrega el código 51.
export function enlaceWhatsApp(telefono, mensaje) {
  let digitos = String(telefono).replace(/\D/g, "");
  if (digitos.length === 9) digitos = `51${digitos}`;

  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`;
}

// Enlace "Abrir en Google Maps" para una dirección
export const enlaceMapa = (direccion) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(direccion)}`;