import Link from "next/link";

export default function StatCard({ titulo, valor, href }) {
  const contenido = (
    <>
      <p className="text-sm text-marron-suave">{titulo}</p>
      <p className="mt-2 font-titulo text-4xl font-semibold text-marron">
        {valor}
      </p>
    </>
  );
  const clases = "rounded-2xl border border-beige-medio bg-crema p-6";

  return href ? (
    <Link
      href={href}
      className={`${clases} block transition hover:-translate-y-1 hover:shadow-md`}
    >
      {contenido}
    </Link>
  ) : (
    <div className={clases}>{contenido}</div>
  );
}