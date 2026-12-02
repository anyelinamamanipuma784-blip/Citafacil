"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Alert from "@/components/ui/Alert";
import EstadoBadge from "@/components/appointments/EstadoBadge";
import { cambiarEstadoCita, cancelarCita } from "@/services/reservas";
import { formatearFechaCorta } from "@/lib/fechas";
import { formatearPrecio } from "@/lib/formato";

const BOTON =
  "rounded-full border px-3 py-1 text-xs font-medium transition-colors disabled:opacity-50";

export default function CitasAdmin({ citas }) {
  const router = useRouter();
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [ocupado, setOcupado] = useState(null);

  const ejecutar = async (cita, accion) => {
    if (
      accion === "cancelar" &&
      !window.confirm(`¿Cancelar la cita de ${cita.cliente}?`)
    ) {
      return;
    }

    setMensaje("");
    setError("");
    setOcupado(cita.id);

    let resultado;
    if (accion === "cancelar") resultado = await cancelarCita(cita.id);
    else if (accion === "confirmar")
      resultado = await cambiarEstadoCita(cita.id, "confirmada");
    else resultado = await cambiarEstadoCita(cita.id, "completada");

    setOcupado(null);

    if (resultado.status === 401) {
      return router.push("/login?redirect=%2Fadmin%2Fcitas");
    }
    if (!resultado.ok) {
      setError(resultado.mensaje || "No se pudo actualizar la cita");
      return;
    }

    setMensaje(resultado.mensaje);
    router.refresh();
  };

  return (
    <div>
      <div className="flex flex-col gap-3">
        {mensaje && <Alert tipo="exito">{mensaje}</Alert>}
        {error && <Alert>{error}</Alert>}
      </div>

      <p className="mt-4 text-sm text-marron-suave">
        Mostrando {citas.length} {citas.length === 1 ? "cita" : "citas"}
      </p>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-beige-medio bg-crema">
        <table className="w-full min-w-[960px] text-left text-sm">
          <thead className="bg-beige text-marron-suave">
            <tr>
              <th className="px-4 py-3 font-medium">Fecha</th>
              <th className="px-4 py-3 font-medium">Hora</th>
              <th className="px-4 py-3 font-medium">Cliente</th>
              <th className="px-4 py-3 font-medium">Servicio</th>
              <th className="px-4 py-3 font-medium">Profesional</th>
              <th className="px-4 py-3 font-medium">Precio</th>
              <th className="px-4 py-3 font-medium">Estado</th>
              <th className="px-4 py-3 text-right font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige-medio">
            {citas.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-marron-suave">
                  No hay citas con estos filtros.
                </td>
              </tr>
            )}

            {citas.map((cita) => (
              <tr key={cita.id}>
                <td className="whitespace-nowrap px-4 py-3 text-marron">
                  {formatearFechaCorta(cita.fecha)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-marron">
                  {cita.hora_inicio} – {cita.hora_fin}
                </td>
                <td className="px-4 py-3">
                  <span className="block font-medium text-marron">
                    {cita.cliente}
                  </span>
                  {cita.cliente_telefono && (
                    <span className="block text-xs text-marron-suave">
                      {cita.cliente_telefono}
                    </span>
                  )}
                  {cita.observaciones && (
                    <span className="mt-1 block max-w-[14rem] text-xs text-marron-suave">
                      Obs.: {cita.observaciones}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-marron">{cita.servicio}</td>
                <td className="px-4 py-3 text-marron-suave">{cita.empleado}</td>
                <td className="whitespace-nowrap px-4 py-3 text-marron">
                  {formatearPrecio(cita.precio)}
                </td>
                <td className="px-4 py-3">
                  <EstadoBadge estado={cita.estado} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    {cita.estado === "pendiente" && (
                      <button
                        type="button"
                        disabled={ocupado === cita.id}
                        onClick={() => ejecutar(cita, "confirmar")}
                        className={`${BOTON} border-emerald-300 text-emerald-800 hover:bg-emerald-50`}
                      >
                        Confirmar
                      </button>
                    )}
                    {cita.estado === "confirmada" && (
                      <button
                        type="button"
                        disabled={ocupado === cita.id}
                        onClick={() => ejecutar(cita, "completar")}
                        className={`${BOTON} border-stone-300 text-stone-700 hover:bg-stone-100`}
                      >
                        Completar
                      </button>
                    )}
                    {(cita.estado === "pendiente" ||
                      cita.estado === "confirmada") && (
                      <button
                        type="button"
                        disabled={ocupado === cita.id}
                        onClick={() => ejecutar(cita, "cancelar")}
                        className={`${BOTON} border-red-300 text-red-800 hover:bg-red-50`}
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}