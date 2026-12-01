import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import FeaturedServices from "@/components/home/FeaturedServices";
import HowItWorks from "@/components/home/HowItWorks";
import Gallery from "@/components/home/Gallery";
import LocationPreview from "@/components/home/LocationPreview";
import { obtenerServicios } from "@/services/servicios";
import { obtenerConfiguracion } from "@/services/configuracion";

// Toma el primer servicio de cada categoría para mostrar variedad
function elegirDestacados(servicios, cantidad = 3) {
  const porCategoria = new Map();
  for (const servicio of servicios) {
    if (!porCategoria.has(servicio.categoria)) {
      porCategoria.set(servicio.categoria, servicio);
    }
  }
  return [...porCategoria.values()].slice(0, cantidad);
}

export default async function Home() {
  const [servicios, configuracion] = await Promise.all([
    obtenerServicios(),
    obtenerConfiguracion(),
  ]);

  return (
    <main>
      <Hero />
      <AboutPreview />
      <FeaturedServices servicios={elegirDestacados(servicios)} />
      <HowItWorks />
      <Gallery />
      <LocationPreview config={configuracion} />
    </main>
  );
}