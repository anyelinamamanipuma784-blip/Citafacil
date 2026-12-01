export default function MapEmbed({ direccion }) {
  const url = `https://www.google.com/maps?q=${encodeURIComponent(direccion)}&output=embed`;

  return (
    <div className="overflow-hidden rounded-2xl border border-beige-medio">
      <iframe
        title="Ubicación de Maison Dorée en el mapa"
        src={url}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-80 w-full md:h-full md:min-h-96"
      />
    </div>
  );
}