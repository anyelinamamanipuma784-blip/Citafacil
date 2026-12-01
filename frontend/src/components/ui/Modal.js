"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

// Usa el elemento <dialog> nativo: ya trae cierre con Escape y manejo del foco.
// El contenido solo se monta mientras está abierto, así el formulario
// empieza limpio cada vez.
export default function Modal({ abierto, onCerrar, titulo, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (!dialogo) return;

    if (abierto && !dialogo.open) dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  return (
    <dialog
      ref={ref}
      onClose={onCerrar}
      onClick={(evento) => {
        // Clic en el fondo oscuro (fuera del contenido)
        if (evento.target === ref.current) onCerrar();
      }}
      className="m-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-beige-medio bg-crema p-0 text-marron backdrop:bg-marron/50"
    >
      {abierto && (
        <div className="p-6 md:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <h2 className="font-titulo text-3xl font-semibold text-marron">
              {titulo}
            </h2>
            <button
              type="button"
              onClick={onCerrar}
              aria-label="Cerrar"
              className="rounded-full p-1 text-marron-suave transition-colors hover:text-marron"
            >
              <X size={22} />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}