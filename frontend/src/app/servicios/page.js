import ServiceCard from "@/components/services/ServiceCard";
import ServiceFilter from "@/components/services/ServiceFilter";
import { obtenerCategorias, obtenerServicios } from "@/services/servicios";

export const metadata = {
  title: "Servicios | Maison Dorée",
  description:
    "Conoce los servicios de Maison Dorée: manicure, pedicure, cabello, maquillaje y tratamientos faciales. Consulta precios y reserva tu cita en línea.",
};

export default async function ServiciosPage({ searchParams }) {
  const { categoria } = await searchParams;
  const categoriaActiva =
    typeof categoria === "string" && categoria ? categoria : undefined;

  const [categorias, servicios] = await Promise.all([
    obtenerCategorias(),
    obtenerServicios(categoriaActiva),
  ]);

  return (
    <main className="bg-crema">
      <section className="bg-beige px-4 py-14 text-center">
        <h1 className="font-titulo text-5xl font-semibold text-marron">
          Nuestros servicios
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-marron-suave">
          Cuidado profesional para ti, con productos de calidad y atención
          personalizada.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <ServiceFilter categorias={categorias} activa={categoriaActiva} />

        {servicios.length === 0 ? (
          <p className="mt-16 text-center text-marron-suave">
            No encontramos servicios en esta categoría por ahora.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((servicio) => (
              <ServiceCard key={servicio.id} servicio={servicio} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}