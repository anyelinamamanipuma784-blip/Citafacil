import Link from "next/link";

export default function ServiceFilter({ categorias, activa }) {
  const items = [
    { nombre: "Todos", href: "/servicios", seleccionado: !activa },
    ...categorias.map((categoria) => ({
      nombre: categoria,
      href: `/servicios?categoria=${encodeURIComponent(categoria)}`,
      seleccionado: categoria === activa,
    })),
  ];

  return (
    <nav
      aria-label="Categorías de servicios"
      className="flex flex-wrap justify-center gap-2"
    >
      {items.map((item) => (
        <Link
          key={item.nombre}
          href={item.href}
          aria-current={item.seleccionado ? "page" : undefined}
          className={`rounded-full border px-5 py-2 text-sm transition-colors ${
            item.seleccionado
              ? "border-dorado bg-dorado text-marron"
              : "border-beige-medio text-marron-suave hover:border-dorado hover:text-marron"
          }`}
        >
          {item.nombre}
        </Link>
      ))}
    </nav>
  );
}