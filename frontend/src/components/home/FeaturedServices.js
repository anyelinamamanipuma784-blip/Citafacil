import Button from "@/components/ui/Button";
import ServiceCard from "@/components/services/ServiceCard";

export default function FeaturedServices({ servicios }) {
  if (servicios.length === 0) return null;

  return (
    <section className="bg-beige px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="revelar text-center">
          <h2 className="font-titulo text-4xl font-semibold text-marron md:text-5xl">
            Servicios destacados
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-marron-suave">
            Una selección de lo que más disfrutan nuestras clientas.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio) => (
            <ServiceCard key={servicio.id} servicio={servicio} titulo="h3" />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/servicios" variante="secundario">
            Ver todos los servicios
          </Button>
        </div>
      </div>
    </section>
  );
}