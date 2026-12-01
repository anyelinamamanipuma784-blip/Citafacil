import Link from "next/link";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-dorado focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTES = {
  primario: "bg-dorado text-marron hover:bg-dorado-oscuro hover:text-crema",
  secundario: "border border-dorado text-marron hover:bg-beige",
  claro: "border border-crema text-crema hover:bg-crema hover:text-marron",
  texto: "px-3 text-marron-suave hover:text-marron",
};

// Si recibe "href" se comporta como enlace; si no, como botón
export default function Button({
  href,
  variante = "primario",
  className = "",
  cargando = false,
  disabled = false,
  type = "button",
  children,
  ...props
}) {
  const clases = `${BASE} ${VARIANTES[variante]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={clases} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={clases}
      disabled={cargando || disabled}
      {...props}
    >
      {cargando ? "Procesando..." : children}
    </button>
  );
}