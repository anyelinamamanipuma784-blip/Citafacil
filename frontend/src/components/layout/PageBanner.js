export default function PageBanner({ titulo, subtitulo }) {
  return (
    <section className="bg-beige px-4 py-14 text-center">
      <h1 className="aparecer font-titulo text-5xl font-semibold text-marron">
        {titulo}
      </h1>
      {subtitulo && (
        <p className="aparecer mx-auto mt-3 max-w-xl text-marron-suave">
          {subtitulo}
        </p>
      )}
    </section>
  );
}