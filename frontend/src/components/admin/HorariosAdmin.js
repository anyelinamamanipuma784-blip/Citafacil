"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import {
  actualizarHorario,
  crearHorario,
  eliminarHorario,
  listarHorarios,
} from "@/services/admin";
import { validarHorario } from "@/lib/validaciones";

const LOGIN = "/login?redirect=%2Fadmin%2Fhorarios";
const DIAS = ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const CLASE_SELECT =
  "w-full rounded-xl border border-beige-medio bg-crema px-4 py-3 text-marron focus:outline-none focus:ring-2 focus:ring-dorado";

function HorarioForm({ horario, empleados, empleadoInicial, onGuardado, onCancelar }) {
  const router = useRouter();
  const editando = Boolean(horario);

  const [datos, setDatos] = useState({
    empleado_id: String(horario?.empleado_id ?? empleadoInicial ?? ""),
    dia_semana: String(horario?.dia_semana ?? 1),
    hora_inicio: horario ? horario.hora_inicio.slice(0, 5) : "09:00",
    hora_fin: horario ? horario.hora_fin.slice(0, 5) : "18:00",
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (evento) =>
    setDatos({ ...datos, [evento.target.name]: evento.target.value });

  const enviar = async (evento) => {
    evento.preventDefault();
    setErrorGeneral("");

    const erroresLocales = validarHorario(datos);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    const cuerpo = {
      empleado_id: Number(datos.empleado_id),
      dia_semana: Number(datos.dia_semana),
      hora_inicio: datos.hora_inicio,
      hora_fin: datos.hora_fin,
    };

    setEnviando(true);
    const resultado = editando
      ? await actualizarHorario(horario.id, cuerpo)
      : await crearHorario(cuerpo);
    setEnviando(false);

    if (resultado.status === 401) return router.push(LOGIN);
    if (!resultado.ok) {
      setErrores(resultado.errores || {});
      setErrorGeneral(resultado.mensaje || "No se pudo guardar el horario");
      return;
    }
    onGuardado(resultado.mensaje);
  };

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      {errorGeneral && <Alert>{errorGeneral}</Alert>}

      <div>
        <label htmlFor="hor-empleado" className="mb-1.5 block text-sm font-medium text-marron">
          Profesional
        </label>
        <select id="hor-empleado" name="empleado_id" value={datos.empleado_id}
          onChange={cambiar} className={CLASE_SELECT}>
          <option value="">Elige una profesional</option>
          {empleados.map((e) => (
            <option key={e.id} value={e.id}>
              {e.nombre} {e.apellido}
              {e.estado !== "activo" ? " (inactiva)" : ""}
            </option>
          ))}
        </select>
        {errores.empleado_id && (
          <p className="mt-1 text-sm text-red-700">{errores.empleado_id}</p>
        )}
      </div>

      <div>
        <label htmlFor="hor-dia" className="mb-1.5 block text-sm font-medium text-marron">
          Día de la semana
        </label>
        <select id="hor-dia" name="dia_semana" value={datos.dia_semana}
          onChange={cambiar} className={CLASE_SELECT}>
          {DIAS.slice(1).map((nombre, indice) => (
            <option key={nombre} value={indice + 1}>{nombre}</option>
          ))}
        </select>
        {errores.dia_semana && (
          <p className="mt-1 text-sm text-red-700">{errores.dia_semana}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input id="hor-inicio" name="hora_inicio" type="time" label="Hora de inicio"
          value={datos.hora_inicio} onChange={cambiar} error={errores.hora_inicio} />
        <Input id="hor-fin" name="hora_fin" type="time" label="Hora de fin"
          value={datos.hora_fin} onChange={cambiar} error={errores.hora_fin} />
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <Button variante="secundario" onClick={onCancelar}>Cancelar</Button>
        <Button type="submit" cargando={enviando}>
          {editando ? "Guardar cambios" : "Agregar horario"}
        </Button>
      </div>
    </form>
  );
}

export default function HorariosAdmin({ empleados, inicialesHorarios }) {
  const router = useRouter();
  const [horarios, setHorarios] = useState(inicialesHorarios);
  const [modal, setModal] = useState({ abierto: false, horario: null, empleadoId: null });
  const [mensaje, setMensaje] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");

  const recargar = async () => {
    const resultado = await listarHorarios();
    if (resultado.status === 401) return router.push(LOGIN);
    if (resultado.ok) setHorarios(resultado.datos);
    else setErrorGeneral(resultado.mensaje || "No se pudo actualizar la lista");
  };

  const cerrarModal = () => setModal({ abierto: false, horario: null, empleadoId: null });

  const alGuardar = (texto) => {
    cerrarModal();
    setErrorGeneral("");
    setMensaje(texto);
    recargar();
  };

  const eliminar = async (horario) => {
    if (
      !window.confirm(
        `¿Eliminar el horario de ${DIAS[horario.dia_semana]} (${horario.hora_inicio.slice(0, 5)} a ${horario.hora_fin.slice(0, 5)})?`
      )
    ) {
      return;
    }

    setMensaje("");
    setErrorGeneral("");
    const resultado = await eliminarHorario(horario.id);

    if (resultado.status === 401) return router.push(LOGIN);
    if (!resultado.ok) {
      setErrorGeneral(resultado.mensaje || "No se pudo eliminar el horario");
      return;
    }
    setMensaje(resultado.mensaje);
    recargar();
  };

  return (
    <div>
      <h1 className="font-titulo text-4xl font-semibold text-marron">Horarios</h1>
      <p className="mt-1 text-sm text-marron-suave">
        Define cuándo atiende cada profesional. Los días sin horario, esa profesional no recibe
        reservas.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        {mensaje && <Alert tipo="exito">{mensaje}</Alert>}
        {errorGeneral && <Alert>{errorGeneral}</Alert>}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {empleados.map((empleado) => {
          const filas = horarios.filter((h) => h.empleado_id === empleado.id);

          return (
            <section
              key={empleado.id}
              className="rounded-2xl border border-beige-medio bg-crema p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-titulo text-2xl font-semibold text-marron">
                    {empleado.nombre} {empleado.apellido}
                  </h2>
                  <p className="text-xs text-marron-suave">
                    {empleado.especialidad}
                    {empleado.estado !== "activo" && " · Inactiva"}
                  </p>
                </div>
                <Button
                  variante="secundario"
                  className="py-2"
                  onClick={() =>
                    setModal({ abierto: true, horario: null, empleadoId: empleado.id })
                  }
                >
                  <Plus size={14} aria-hidden="true" />
                  Agregar
                </Button>
              </div>

              {filas.length === 0 ? (
                <p className="mt-4 text-sm text-marron-suave">Sin horarios definidos.</p>
              ) : (
                <ul className="mt-4 divide-y divide-beige-medio">
                  {filas.map((fila) => (
                    <li key={fila.id} className="flex items-center justify-between py-2 text-sm">
                      <span className="text-marron">
                        <strong className="font-medium">{DIAS[fila.dia_semana]}</strong>
                        <span className="ml-3 text-marron-suave">
                          {fila.hora_inicio.slice(0, 5)} – {fila.hora_fin.slice(0, 5)}
                        </span>
                      </span>
                      <span className="flex gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setModal({ abierto: true, horario: fila, empleadoId: null })
                          }
                          aria-label={`Editar horario del ${DIAS[fila.dia_semana]}`}
                          title="Editar"
                          className="rounded-full p-2 text-marron-suave transition-colors hover:bg-beige hover:text-marron"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => eliminar(fila)}
                          aria-label={`Eliminar horario del ${DIAS[fila.dia_semana]}`}
                          title="Eliminar"
                          className="rounded-full p-2 text-marron-suave transition-colors hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      <Modal
        abierto={modal.abierto}
        onCerrar={cerrarModal}
        titulo={modal.horario ? "Editar horario" : "Nuevo horario"}
      >
        <HorarioForm
          horario={modal.horario}
          empleados={empleados}
          empleadoInicial={modal.empleadoId}
          onGuardado={alGuardar}
          onCancelar={cerrarModal}
        />
      </Modal>
    </div>
  );
}