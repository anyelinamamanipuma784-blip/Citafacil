const ESTILOS = {
  pendiente: "border-amber-200 bg-amber-50 text-amber-800",
  confirmada: "border-emerald-200 bg-emerald-50 text-emerald-800",
  cancelada: "border-red-200 bg-red-50 text-red-800",
  completada: "border-stone-300 bg-stone-100 text-stone-700",
};

const ETIQUETAS = {
  pendiente: "Pendiente",
  confirmada: "Confirmada",
  cancelada: "Cancelada",
  completada: "Completada",
};

export default function EstadoBadge({ estado }) {
  return (
    <span
      className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${ESTILOS[estado]}`}
    >
      {ETIQUETAS[estado] ?? estado}
    </span>
  );
}