"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock } from "lucide-react";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import StepIndicator from "./StepIndicator";
import { crearReserva, obtenerDisponibilidad } from "@/services/reservas";
import { formatearDuracion, formatearPrecio } from "@/lib/formato";
import {
  MAX_DIAS_ANTICIPACION,
  formatearFecha,
  hoyLima,
  sumarDias,
} from "@/lib/fechas";

const PASOS = ["Servicio", "Profesional", "Fecha y hora", "Confirmar"];
const LOGIN = "/login?redirect=%2Freservar";

export default function ReservaWizard({ servicios, empleados, servicioInicial }) {
  const router = useRouter();
  const hoy = hoyLima();
  const maxFecha = sumarDias(hoy, MAX_DIAS_ANTICIPACION);

  const inicial = servicios.find((s) => s.id === servicioInicial) ?? null;

  const [paso, setPaso] = useState(inicial ? 2 : 1);
  const [servicio, setServicio] = useState(inicial);
  const [empleadoId, setEmpleadoId] = useState(null); // null = sin preferencia
  const [fecha, setFecha] = useState("");
  const [horarios, setHorarios] = useState(null);
  const [cargandoHorarios, setCargandoHorarios] = useState(false);
  const [errorHorarios, setErrorHorarios] = useState("");
  const [hora, setHora] = useState(null);
  const [observaciones, setObservaciones] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const ultimaConsulta = useRef(0);

  const empleado = empleados.find((e) => e.id === empleadoId) ?? null;

  const limpiarHorarios = () => {
    ultimaConsulta.current += 1; // descarta respuestas que aún estén en camino
    setHorarios(null);
    setCargandoHorarios(false);
    setErrorHorarios("");
  };

  const cargarHorarios = async ({ servicioId, empleado: idEmpleado, dia }) => {
    const consulta = ++ultimaConsulta.current;
    setCargandoHorarios(true);
    setErrorHorarios("");
    setHorarios(null);

    const resultado = await obtenerDisponibilidad({
      servicioId,
      empleadoId: idEmpleado,
      fecha: dia,
    });

    // Si el usuario cambió algo mientras esperábamos, ignoramos esta respuesta
    if (consulta !== ultimaConsulta.current) return;

    setCargandoHorarios(false);
    if (resultado.status === 401) return router.push(LOGIN);
    if (!resultado.ok) {
      setErrorHorarios(resultado.mensaje || "No se pudo consultar la disponibilidad");
      return;
    }
    setHorarios(resultado.datos.horarios);
  };

  const elegirServicio = (elegido) => {
    setServicio(elegido);
    setHora(null);
    setError("");
    setPaso(2);

    if (fecha) {
      cargarHorarios({ servicioId: elegido.id, empleado: empleadoId, dia: fecha });
    } else {
      limpiarHorarios();
    }
  };

  const elegirEmpleado = (id) => {
    setEmpleadoId(id);
    setHora(null);
    setError("");
    setPaso(3);

    if (fecha) {
      cargarHorarios({ servicioId: servicio.id, empleado: id, dia: fecha });
    }
  };

  const cambiarFecha = (evento) => {
    const dia = evento.target.value;
    setFecha(dia);
    setHora(null);
    setError("");

    if (!dia) return limpiarHorarios();

    if (dia < hoy || dia > maxFecha) {
      limpiarHorarios();
      setErrorHorarios(
        dia < hoy
          ? "No puedes reservar en una fecha pasada"
          : `Solo puedes reservar con hasta ${MAX_DIAS_ANTICIPACION} días de anticipación`
      );
      return;
    }

    cargarHorarios({ servicioId: servicio.id, empleado: empleadoId, dia });
  };

  const confirmar = async () => {
    setError("");
    setEnviando(true);

    const resultado = await crearReserva({
      servicio_id: servicio.id,
      empleado_id: empleadoId,
      fecha,
      hora_inicio: hora,
      observaciones: observaciones.trim(),
    });

    setEnviando(false);

    if (resultado.status === 401) return router.push(LOGIN);

    if (!resultado.ok) {
      setError(resultado.mensaje || "No se pudo registrar la reserva");

      // Horario ocupado o dato inválido: volvemos a elegir con la lista al día
      if (resultado.status === 409 || resultado.status === 400) {
        setHora(null);
        setPaso(3);
        cargarHorarios({ servicioId: servicio.id, empleado: empleadoId, dia: fecha });
      }
      return;
    }

    router.push(`/reservar/confirmacion/${resultado.datos.id}`);
  };

  return (
    <div>
      <StepIndicator pasos={PASOS} actual={paso} />

      {error && (
        <div className="mt-6">
          <Alert>{error}</Alert>
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-beige-medio bg-crema p-6 md:p-8">
        {/* PASO 1: servicio */}
        {paso === 1 && (
          <section>
            <h2 className="font-titulo text-3xl font-semibold text-marron">
              Elige tu servicio
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {servicios.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={servicio?.id === s.id}
                  onClick={() => elegirServicio(s)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    servicio?.id === s.id
                      ? "border-dorado bg-beige"
                      : "border-beige-medio hover:border-dorado"
                  }`}
                >
                  <span className="text-xs text-marron-suave">{s.categoria}</span>
                  <span className="mt-1 block font-medium text-marron">
                    {s.nombre}
                  </span>
                  <span className="mt-2 flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-1 text-marron-suave">
                      <Clock size={14} aria-hidden="true" />
                      {formatearDuracion(s.duracion)}
                    </span>
                    <span className="font-semibold text-marron">
                      {formatearPrecio(s.precio)}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* PASO 2: profesional */}
        {paso === 2 && (
          <section>
            <h2 className="font-titulo text-3xl font-semibold text-marron">
              ¿Con quién quieres atenderte?
            </h2>
            <p className="mt-1 text-sm text-marron-suave">
              Servicio elegido: <strong>{servicio.nombre}</strong>
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={empleadoId === null}
                onClick={() => elegirEmpleado(null)}
                className={`rounded-2xl border p-4 text-left transition ${
                  empleadoId === null
                    ? "border-dorado bg-beige"
                    : "border-beige-medio hover:border-dorado"
                }`}
              >
                <span className="block font-medium text-marron">Sin preferencia</span>
                <span className="mt-1 block text-sm text-marron-suave">
                  Te asignamos a la primera profesional disponible.
                </span>
              </button>

              {empleados.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  aria-pressed={empleadoId === e.id}
                  onClick={() => elegirEmpleado(e.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    empleadoId === e.id
                      ? "border-dorado bg-beige"
                      : "border-beige-medio hover:border-dorado"
                  }`}
                >
                  <span className="block font-medium text-marron">
                    {e.nombre} {e.apellido}
                  </span>
                  <span className="mt-1 block text-sm text-marron-suave">
                    {e.especialidad}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8">
              <Button variante="secundario" onClick={() => setPaso(1)}>
                Atrás
              </Button>
            </div>
          </section>
        )}

        {/* PASO 3: fecha y hora */}
        {paso === 3 && (
          <section>
            <h2 className="font-titulo text-3xl font-semibold text-marron">
              Elige fecha y hora
            </h2>

            <Input
              id="reserva-fecha"
              type="date"
              label="Fecha"
              min={hoy}
              max={maxFecha}
              value={fecha}
              onChange={cambiarFecha}
              className="mt-6 max-w-xs"
            />

            <div className="mt-6" aria-live="polite">
              {cargandoHorarios && (
                <p className="text-sm text-marron-suave">Buscando horarios...</p>
              )}

              {errorHorarios && <Alert>{errorHorarios}</Alert>}

              {horarios && horarios.length === 0 && (
                <p className="text-sm text-marron-suave">
                  No hay horarios disponibles ese día. Prueba con otra fecha.
                </p>
              )}

              {horarios && horarios.length > 0 && (
                <div>
                  <p className="mb-3 text-sm font-medium text-marron">
                    Horarios disponibles
                  </p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                    {horarios.map((h) => (
                      <button
                        key={h.hora_inicio}
                        type="button"
                        aria-pressed={hora === h.hora_inicio}
                        onClick={() => setHora(h.hora_inicio)}
                        className={`rounded-xl border px-3 py-2 text-sm transition ${
                          hora === h.hora_inicio
                            ? "border-dorado bg-dorado text-marron"
                            : "border-beige-medio text-marron hover:border-dorado"
                        }`}
                      >
                        {h.hora_inicio}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap justify-between gap-3">
              <Button variante="secundario" onClick={() => setPaso(2)}>
                Atrás
              </Button>
              <Button
                disabled={!hora}
                onClick={() => {
                  setError("");
                  setPaso(4);
                }}
              >
                Continuar
              </Button>
            </div>
          </section>
        )}

        {/* PASO 4: resumen */}
        {paso === 4 && (
          <section>
            <h2 className="font-titulo text-3xl font-semibold text-marron">
              Revisa y confirma
            </h2>

            <dl className="mt-6 divide-y divide-beige-medio rounded-2xl border border-beige-medio">
              {[
                ["Servicio", servicio.nombre],
                [
                  "Profesional",
                  empleado
                    ? `${empleado.nombre} ${empleado.apellido}`
                    : "Sin preferencia (se asigna automáticamente)",
                ],
                ["Fecha", formatearFecha(fecha)],
                ["Hora", hora],
                ["Duración", formatearDuracion(servicio.duracion)],
                ["Precio", formatearPrecio(servicio.precio)],
              ].map(([etiqueta, valor]) => (
                <div key={etiqueta} className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-sm text-marron-suave">{etiqueta}</dt>
                  <dd className="text-right text-sm font-medium text-marron first-letter:uppercase">
                    {valor}
                  </dd>
                </div>
              ))}
            </dl>

            <Textarea
              id="reserva-observaciones"
              label="Observaciones (opcional)"
              rows={3}
              maxLength={500}
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              className="mt-6"
            />

            <p className="mt-4 text-xs text-marron-suave">
              Tu cita quedará pendiente hasta que el salón la confirme.
            </p>

            <div className="mt-8 flex flex-wrap justify-between gap-3">
              <Button variante="secundario" onClick={() => setPaso(3)}>
                Atrás
              </Button>
              <Button onClick={confirmar} cargando={enviando}>
                Confirmar reserva
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}