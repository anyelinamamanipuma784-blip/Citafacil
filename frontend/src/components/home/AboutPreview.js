import Foto from "@/components/ui/Foto";
import Button from "@/components/ui/Button";

export default function AboutPreview() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
      <div className="revelar relative aspect-[4/5] overflow-hidden rounded-2xl bg-beige-medio">
        <Foto
          src="/images/nosotros.jpg"
          alt="Ambiente cálido del salón Maison Dorée"
          sizes="(min-width: 768px) 50vw, 100vw"
          conInicial={false}
        />
      </div>

      <div className="revelar">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-dorado-oscuro">
          Sobre nosotros
        </p>
        <h2 className="mt-3 font-titulo text-4xl font-semibold text-marron md:text-5xl">
          Un espacio pensado para ti
        </h2>
        <p className="mt-5 leading-relaxed text-marron-suave">
          En Maison Dorée creemos que cuidarte debe sentirse como un momento
          especial. Combinamos técnica profesional, productos de calidad y una
          atención cercana para que cada visita termine con una sonrisa.
        </p>
        <Button href="/nosotros" variante="secundario" className="mt-8">
          Conocer más
        </Button>
      </div>
    </section>
  );
}