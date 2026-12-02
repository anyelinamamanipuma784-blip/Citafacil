"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Power, PowerOff } from "lucide-react";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import {
  actualizarEmpleado,
  crearEmpleado,
  desactivarEmpleado,
  listarEmpleados,
} from "@/services/admin";
import { validarEmpleado } from "@/lib/validaciones";

const LOGIN = "/login?redirect=%2Fadmin%2Fempleados";

function EmpleadoForm({ empleado, onGuardado, onCancelar }) {
  const router = useRouter();
  const editando = Boolean(empleado);

  const [datos, setDatos] = useState({
    nombre: empleado?.nombre ?? "",
    apellido: empleado?.apellido ?? "",
    telefono: empleado?.telefono ?? "",
    especialidad: empleado?.especialidad ?? "",
    estado: empleado?.estado ?? "activo",
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (evento) =>
    setDatos({ ...datos, [evento.target.name]: evento.target.value });

  const enviar = async (evento) => {
    evento.preventDefault();
    setErrorGeneral("");

    const erroresLocales = validarEmpleado(datos);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    const cuerpo = {
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      telefono: datos.telefono.trim(),
      especialidad: datos.especialidad.trim(),
      ...(editando && { estado: datos.estado }),
    };

    setEnviando(true);
    const resultado = editando
      ? await actualizarEmpleado(empleado.id, cuerpo)
      : await crearEmpleado(cuerpo);
    setEnviando(false);

    if (resultado.status === 401) return router.push(LOGIN);
    if (!resultado.ok) {
      setErrores(resultado.errores || {});
      setErrorGeneral(resultado.mensaje || "No se pudo guardar");
      return;
    }
    onGuardado(resultado.mensaje);
  };

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      {errorGeneral && <Alert>{errorGeneral}</Alert>}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input id="emp-nombre" name="nombre" label="Nombre" maxLength={80}
          value={datos.nombre} onChange={cambiar} error={errores.nombre} />
        <Input id="emp-apellido" name="apellido" label="Apellido" maxLength={80}
          value={datos.apellido} onChange={cambiar} error={errores.apellido} />
      </div>

      <Input id="emp-telefono" name="telefono" type="tel" label="Teléfono (opcional)"
        value={datos.telefono} onChange={cambiar} error={errores.telefono} />

      <Input id="emp-especialidad" name="especialidad" label="Especialidad" maxLength={100}
        value={datos.especialidad} onChange={cambiar} error={errores.especialidad} />

      {editando && (
        <div>
          <label htmlFor="emp-estado" className="mb-1.5 block text-sm font-medium text-marron">
            Estado
          </label>
          <select
            id="emp-estado"
            name="estado"
            value={datos.estado}
            onChange={cambiar}
            className="w-full rounded-xl border border-beige-medio bg-crema px-4 py-3 text-marron focus:outline-none focus:ring-2 focus:ring-dorado"
          >
            <option value="activo">Activo (aparece al reservar)</option>
            <option value="inactivo">Inactivo (oculto)</option>
          </select>
        </div>
      )}

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <Button variante="secundario" onClick={onCancelar}>Cancelar</Button>
        <Button type="submit" cargando={enviando}>
          {editando ? "Guardar cambios" : "Crear empleado"}
        </Button>
      </div>
    </form>
  );
}

export default function EmpleadosAdmin({ iniciales }) {
  const router = useRouter();
  const [empleados, setEmpleados] = useState(iniciales);
  const [modal, setModal] = useState({ abierto: false, empleado: null });
  const [mensaje, setMensaje] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");
  const [ocupado, setOcupado] = useState(null);

  const recargar = async () => {
    const resultado = await listarEmpleados();
    if (resultado.status === 401) return router.push(LOGIN);
    if (resultado.ok) setEmpleados(resultado.datos);
    else setErrorGeneral(resultado.mensaje || "No se pudo actualizar la lista");
  };

  const cerrarModal = () => setModal({ abierto: false, empleado: null });

  const alGuardar = (texto) => {
    cerrarModal();
    setErrorGeneral("");
    setMensaje(texto);
    recargar();
  };

  const cambiarEstado = async (empleado) => {
    const activar = empleado.estado !== "activo";

    if (
      !activar &&
      !window.confirm(
        `¿Desactivar a ${empleado.nombre}? Dejará de aparecer al reservar (sus citas existentes se conservan).`
      )
    ) {
      return;
    }

    setMensaje("");
    setErrorGeneral("");
    setOcupado(empleado.id);

    // Para activar hay que enviar los datos completos (el PUT los pide todos)
    const resultado = activar
      ? await actualizarEmpleado(empleado.id, {
          nombre: empleado.nombre,
          apellido: empleado.apellido,
          telefono: empleado.telefono ?? "",
          especialidad: empleado.especialidad,
          estado: "activo",
        })
      : await desactivarEmpleado(empleado.id);

    setOcupado(null);

    if (resultado.status === 401) return router.push(LOGIN);
    if (!resultado.ok) {
      setErrorGeneral(resultado.mensaje || "No se pudo cambiar el estado");
      return;
    }
    setMensaje(activar ? "Empleado activado" : "Empleado desactivado");
    recargar();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-titulo text-4xl font-semibold text-marron">Empleados</h1>
          <p className="mt-1 text-sm text-marron-suave">{empleados.length} en total</p>
        </div>
        <Button onClick={() => setModal({ abierto: true, empleado: null })}>
          <Plus size={16} aria-hidden="true" />
          Nuevo empleado
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {mensaje && <Alert tipo="exito">{mensaje}</Alert>}
        {errorGeneral && <Alert>{errorGeneral}</Alert>}
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-beige-medio bg-crema">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-beige text-marron-suave">
            <tr>
              <th className="px-4 py-3 font-medium">Nombre</th>
              <th className="px-4 py-3 font-medium">Especialidad</th>
              <th className="px-4 py-3 font-medium">Teléfono</th>
              <th className="px-4 py-3 font-medium">Estado</th>
              <th className="px-4 py-3 text-right font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige-medio">
            {empleados.map((empleado) => {
              const activo = empleado.estado === "activo";
              return (
                <tr key={empleado.id} className={activo ? "" : "bg-beige/40"}>
                  <td className="px-4 py-3 font-medium text-marron">
                    {empleado.nombre} {empleado.apellido}
                  </td>
                  <td className="px-4 py-3 text-marron-suave">{empleado.especialidad}</td>
                  <td className="px-4 py-3 text-marron-suave">{empleado.telefono || "—"}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        activo ? "bg-emerald-50 text-emerald-800" : "bg-stone-200 text-stone-700"
                      }`}
                    >
                      {activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setModal({ abierto: true, empleado })}
                        aria-label={`Editar a ${empleado.nombre}`}
                        title="Editar"
                        className="rounded-full p-2 text-marron-suave transition-colors hover:bg-beige hover:text-marron"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => cambiarEstado(empleado)}
                        disabled={ocupado === empleado.id}
                        aria-label={`${activo ? "Desactivar" : "Activar"} a ${empleado.nombre}`}
                        title={activo ? "Desactivar" : "Activar"}
                        className="rounded-full p-2 text-marron-suave transition-colors hover:bg-beige hover:text-marron disabled:opacity-50"
                      >
                        {activo ? <PowerOff size={18} /> : <Power size={18} />}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <Modal
        abierto={modal.abierto}
        onCerrar={cerrarModal}
        titulo={modal.empleado ? "Editar empleado" : "Nuevo empleado"}
      >
        <EmpleadoForm
          empleado={modal.empleado}
          onGuardado={alGuardar}
          onCancelar={cerrarModal}
        />
      </Modal>
    </div>
  );
}