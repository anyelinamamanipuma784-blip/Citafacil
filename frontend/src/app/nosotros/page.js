import Button from "@/components/ui/Button";
import PageBanner from "@/components/layout/PageBanner";
import StorySection from "@/components/about/StorySection";
import ValuesGrid from "@/components/about/ValuesGrid";
import TeamGrid from "@/components/about/TeamGrid";
import { obtenerEmpleados } from "@/services/empleados";
import { obtenerServicios } from "@/services/servicios";

export const metadata = {
  title: "Nosotros | Maison Dorée",
  description:
    "Conoce la historia, los valores y el equipo de profesionales de Maison Dorée, tu salón de belleza.",
};

export default async function NosotrosPage() {
  const [empleados, servicios] = await Promise.all([
    obtenerEmpleados(),
    obtenerServicios(),
  ]);

  return (
    <main className="bg-crema">
      <PageBanner
        titulo="Sobre Maison Dorée"
        subtitulo="Belleza, cuidado y atención personalizada en un solo lugar."
      />
      <StorySection
        profesionales={empleados.length}
        servicios={servicios.length}
      />
      <ValuesGrid />
      <TeamGrid empleados={empleados} />

      <section className="bg-beige px-4 py-16 text-center">
        <h2 className="font-titulo text-4xl font-semibold text-marron">
          ¿Lista para tu próxima cita?
        </h2>
        <div className="mt-6">
          <Button href="/reservar">Reservar cita</Button>
        </div>
      </section>
    </main>
  );
}