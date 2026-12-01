export default function TeamGrid({ empleados }) {
  if (empleados.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="revelar text-center">
        <h2 className="font-titulo text-4xl font-semibold text-marron md:text-5xl">
          Nuestro equipo
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-marron-suave">
          Profesionales que cuidan cada detalle.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {empleados.map((empleado) => (
          <article
            key={empleado.id}
            className="revelar rounded-2xl border border-beige-medio bg-crema p-6 text-center"
          >
            <div
              aria-hidden="true"
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-beige-medio font-titulo text-3xl text-marron"
            >
              {empleado.nombre.charAt(0)}
              {empleado.apellido.charAt(0)}
            </div>
            <h3 className="mt-4 font-titulo text-2xl font-semibold text-marron">
              {empleado.nombre} {empleado.apellido}
            </h3>
            <p className="mt-1 text-sm text-marron-suave">
              {empleado.especialidad}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}