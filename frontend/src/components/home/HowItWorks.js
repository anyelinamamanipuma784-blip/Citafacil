import { BadgeCheck, CalendarCheck, Sparkles } from "lucide-react";

const PASOS = [
  {
    icono: Sparkles,
    titulo: "Elige tu servicio",
    texto: "Explora el catálogo y escoge lo que necesitas.",
  },
  {
    icono: CalendarCheck,
    titulo: "Selecciona fecha y hora",
    texto: "Mira los horarios disponibles y elige el que mejor te quede.",
  },
  {
    icono: BadgeCheck,
    titulo: "Confirma tu cita",
    texto: "Recibe la confirmación y llega a tu cita sin esperas.",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="revelar text-center">
        <h2 className="font-titulo text-4xl font-semibold text-marron md:text-5xl">
          Reservar es muy fácil
        </h2>
      </div>

      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {PASOS.map((paso, indice) => {
          const Icono = paso.icono;
          return (
            <li
              key={paso.titulo}
              className="revelar rounded-2xl border border-beige-medio bg-crema p-8 text-center"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-beige text-dorado-oscuro">
                <Icono size={26} aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs font-medium uppercase tracking-widest text-marron-suave">
                Paso {indice + 1}
              </p>
              <h3 className="mt-1 font-titulo text-2xl font-semibold text-marron">
                {paso.titulo}
              </h3>
              <p className="mt-2 text-sm text-marron-suave">{paso.texto}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}