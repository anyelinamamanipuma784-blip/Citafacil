import { Gem, Heart, Sparkles } from "lucide-react";

const VALORES = [
  {
    icono: Gem,
    titulo: "Calidad",
    texto: "Productos y técnicas profesionales en cada servicio.",
  },
  {
    icono: Heart,
    titulo: "Cuidado",
    texto: "Atención cercana y respetuosa, pensada para ti.",
  },
  {
    icono: Sparkles,
    titulo: "Elegancia",
    texto: "Resultados naturales y sofisticados que realzan tu estilo.",
  },
];

export default function ValuesGrid() {
  return (
    <section className="bg-beige px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="revelar text-center font-titulo text-4xl font-semibold text-marron md:text-5xl">
          Lo que nos define
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VALORES.map((valor) => {
            const Icono = valor.icono;
            return (
              <article
                key={valor.titulo}
                className="revelar rounded-2xl border border-beige-medio bg-crema p-8 text-center"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-beige text-dorado-oscuro">
                  <Icono size={26} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-titulo text-2xl font-semibold text-marron">
                  {valor.titulo}
                </h3>
                <p className="mt-2 text-sm text-marron-suave">{valor.texto}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}