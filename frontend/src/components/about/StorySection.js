import Foto from "@/components/ui/Foto";

export default function StorySection({ profesionales, servicios }) {
  const estadisticas = [
    { valor: profesionales, etiqueta: "Profesionales" },
    { valor: servicios, etiqueta: "Servicios" },
    { valor: "24/7", etiqueta: "Reservas en línea" },
  ];

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2">
      <div className="revelar">
        <h2 className="font-titulo text-4xl font-semibold text-marron md:text-5xl">
          Nuestra historia
        </h2>
        <div className="mt-5 space-y-4 leading-relaxed text-marron-suave">
          <p>
            Maison Dorée nació con una idea simple: que ir al salón debe ser
            un momento para ti, sin prisas y con resultados que se notan.
          </p>
          <p>
            Trabajamos con un equipo de profesionales especializadas en cada
            área y elegimos productos de calidad para cuidar tus uñas, tu
            cabello y tu piel.
          </p>
          <p>
            Además, hicimos que reservar sea sencillo: eliges tu servicio, tu
            profesional y el horario que prefieras, todo desde tu celular.
          </p>
        </div>

        <dl className="mt-8 grid grid-cols-3 gap-4">
          {estadisticas.map((dato) => (
            <div
              key={dato.etiqueta}
              className="rounded-2xl border border-beige-medio bg-beige p-4 text-center"
            >
              <dd className="font-titulo text-3xl font-semibold text-marron">
                {dato.valor}
              </dd>
              <dt className="mt-1 text-xs text-marron-suave">{dato.etiqueta}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="revelar relative aspect-[4/5] overflow-hidden rounded-2xl bg-beige-medio">
        <Foto
          src="/images/nosotros.jpg"
          alt="Ambiente cálido del salón Maison Dorée"
          sizes="(min-width: 768px) 50vw, 100vw"
          conInicial={false}
        />
      </div>
    </section>
  );
}