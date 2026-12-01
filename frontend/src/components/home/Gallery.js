import Foto from "@/components/ui/Foto";

// Si cambias las fotos, ajusta también el texto alternativo
const IMAGENES = [
  { src: "/images/galeria-1.jpg", alt: "Manicure elegante en tonos neutros" },
  { src: "/images/galeria-2.jpg", alt: "Peinado recogido para evento" },
  { src: "/images/galeria-3.jpg", alt: "Maquillaje profesional" },
  { src: "/images/galeria-4.jpg", alt: "Tratamiento facial en cabina" },
  { src: "/images/galeria-5.jpg", alt: "Interior del salón Maison Dorée" },
  { src: "/images/galeria-6.jpg", alt: "Cuidado y tratamiento del cabello" },
];

export default function Gallery() {
  return (
    <section className="bg-beige px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="revelar text-center">
          <h2 className="font-titulo text-4xl font-semibold text-marron md:text-5xl">
            Galería
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-marron-suave">
            Un vistazo a nuestro trabajo y a nuestro espacio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {IMAGENES.map((imagen) => (
            <div
              key={imagen.src}
              className="revelar group relative aspect-square overflow-hidden rounded-2xl bg-beige-medio"
            >
              <Foto
                src={imagen.src}
                alt={imagen.alt}
                sizes="(min-width: 768px) 33vw, 50vw"
                conInicial={false}
                className="transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}