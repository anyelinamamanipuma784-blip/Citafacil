import { Check } from "lucide-react";

export default function StepIndicator({ pasos, actual }) {
  return (
    <ol className="flex items-start justify-between gap-2" aria-label="Pasos de la reserva">
      {pasos.map((nombre, indice) => {
        const numero = indice + 1;
        const completado = numero < actual;
        const activo = numero === actual;

        return (
          <li
            key={nombre}
            aria-current={activo ? "step" : undefined}
            className="flex flex-1 flex-col items-center gap-2 text-center"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium ${
                completado
                  ? "border-dorado bg-dorado text-marron"
                  : activo
                    ? "border-dorado bg-crema text-marron"
                    : "border-beige-medio bg-crema text-marron-suave"
              }`}
            >
              {completado ? <Check size={16} aria-hidden="true" /> : numero}
            </span>
            <span
              className={`text-xs ${
                activo ? "font-medium text-marron" : "text-marron-suave"
              }`}
            >
              {nombre}
            </span>
          </li>
        );
      })}
    </ol>
  );
}