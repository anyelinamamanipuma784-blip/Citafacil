"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import EstadoBadge from "./EstadoBadge";
import { cancelarCita } from "@/services/reservas";
import { formatearFecha } from "@/lib/fechas";
import { formatearPrecio } from "@/lib/formato";

function CitaCard({ cita, onCancelar, ocupado }) {
  return (
    <article className="rounded-2xl border border-beige-medio bg-crema p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-titulo text-2xl font-semibold text-marron">
            {cita.servicio}
          </h3>
          <p className="mt-1 block text-sm text-marron-suave first-letter:uppercase">
            {formatearFecha(cita.fecha)} · {cita.hora_inicio} – {cita.hora_fin}
          </p>
          <p className="mt-1 text-sm text-marron-suave">
            Con {cita.empleado} · {formatearPrecio(cita.precio)}
          </p>
          {cita.observaciones && (
            <p className="mt-2 text-xs text-marron-suave">
              Obs.: {cita.observaciones}
            </p>
          )}
        </div>
        <EstadoBadge estado={cita.estado} />
      </div>

      {onCancelar && (
        <div className="mt-4 flex justify-end">
          <Button
            variante="secundario"
            className="py-2"
            disabled={ocupado}
            onClick={() => onCancelar(cita)}
          >
            Cancelar cita
          </Button>
        </div>
      )}
    </article>
  );
}

export default function MisCitas({ proximas, historial }) {
  const router = useRouter();
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [ocupado, setOcupado] = useState(false);

  const cancelar = async (cita) => {
    if (
      !window.confirm(
        `¿Cancelar tu cita de ${cita.servicio} del ${cita.fecha} a las ${cita.hora_inicio}?`
      )
    ) {
      return;
    }

    setMensaje("");
    setError("");
    setOcupado(true);
    const resultado = await cancelarCita(cita.id);
    setOcupado(false);

    if (resultado.status === 401) {
      return router.push("/login?redirect=%2Fmis-citas");
    }
    if (!resultado.ok) {
      setError(resultado.mensaje || "No se pudo cancelar la cita");
      return;
    }

    setMensaje("Cita cancelada correctamente");
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-10">
      {(mensaje || error) && (
        <div>
          {mensaje && <Alert tipo="exito">{mensaje}</Alert>}
          {error && <Alert>{error}</Alert>}
        </div>
      )}

      <section>
        <h2 className="font-titulo text-3xl font-semibold text-marron">
          Próximas citas
        </h2>
        {proximas.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-beige-medio bg-crema p-8 text-center">
            <p className="text-marron-suave">No tienes citas próximas.</p>
            <Button href="/reservar" className="mt-4">
              Reservar una cita
            </Button>
          </div>
        ) : (
          <div className="mt-4 flex flex-col gap-4">
            {proximas.map((cita) => (
              <CitaCard
                key={cita.id}
                cita={cita}
                onCancelar={cancelar}
                ocupado={ocupado}
              />
            ))}
          </div>
        )}
      </section>

      {historial.length > 0 && (
        <section>
          <h2 className="font-titulo text-3xl font-semibold text-marron">
            Historial
          </h2>
          <div className="mt-4 flex flex-col gap-4">
            {historial.map((cita) => (
              <CitaCard key={cita.id} cita={cita} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}