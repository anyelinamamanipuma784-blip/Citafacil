import Foto from "@/components/ui/Foto";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden bg-marron">
      {/* Foto de fondo: si no existe, queda el fondo marrón */}
      <Foto
        src="/images/hero.jpg"
        alt="Interior elegante del salón Maison Dorée"
        sizes="100vw"
        priority
        conInicial={false}
        className="-z-10"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-marron/85 via-marron/55 to-marron/20" />

      <div className="mx-auto w-full max-w-6xl px-4 py-24">
        <div className="aparecer max-w-xl text-crema">
          <p className="text-sm uppercase tracking-[0.3em] text-dorado">
            Salón de belleza
          </p>
          <h1 className="mt-4 font-titulo text-5xl font-semibold leading-tight md:text-7xl">
            Realza tu belleza, cuida tu esencia
          </h1>
          <p className="mt-6 text-lg text-crema/90">
            Manicure, cabello, maquillaje y tratamientos faciales en un
            espacio pensado para que te sientas bien. Reserva tu cita en
            minutos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/reservar">Reservar cita</Button>
            <Button href="/servicios" variante="claro">
              Ver servicios
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}