"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Power, PowerOff } from "lucide-react";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Foto from "@/components/ui/Foto";
import Modal from "@/components/ui/Modal";
import ServicioForm from "./ServicioForm";
import {
  actualizarServicio,
  desactivarServicio,
  listarServiciosAdmin,
} from "@/services/serviciosAdmin";
import { formatearDuracion, formatearPrecio } from "@/lib/formato";

const LOGIN = "/login?redirect=%2Fadmin%2Fservicios";

export default function ServiciosAdmin({ iniciales }) {
  const router = useRouter();
  const [servicios, setServicios] = useState(iniciales);
  const [modal, setModal] = useState({ abierto: false, servicio: null });
  const [mensaje, setMensaje] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");
  const [ocupado, setOcupado] = useState(null);

  const categorias = useMemo(
    () => [...new Set(servicios.map((servicio) => servicio.categoria))].sort(),
    [servicios]
  );

  const recargar = async () => {
    const resultado = await listarServiciosAdmin();

    if (resultado.status === 401) return router.push(LOGIN);
    if (resultado.ok) setServicios(resultado.datos);
    else setErrorGeneral(resultado.mensaje || "No se pudo actualizar la lista");
  };

  const abrirNuevo = () => setModal({ abierto: true, servicio: null });
  const abrirEdicion = (servicio) => setModal({ abierto: true, servicio });
  const cerrarModal = () => setModal({ abierto: false, servicio: null });

  const alGuardar = (texto) => {
    cerrarModal();
    setErrorGeneral("");
    setMensaje(texto);
    recargar();
  };

  const cambiarEstado = async (servicio) => {
    const activar = servicio.estado !== "activo";

    if (
      !activar &&
      !window.confirm(
        `¿Desactivar "${servicio.nombre}"? Dejará de verse en el catálogo.`
      )
    ) {
      return;
    }

    setMensaje("");
    setErrorGeneral("");
    setOcupado(servicio.id);

    // Para activar hay que enviar el servicio completo (el PUT pide todos los campos)
    const resultado = activar
      ? await actualizarServicio(servicio.id, {
          nombre: servicio.nombre,
          descripcion: servicio.descripcion ?? "",
          categoria: servicio.categoria,
          imagen: servicio.imagen,
          precio: servicio.precio,
          duracion: servicio.duracion,
          estado: "activo",
        })
      : await desactivarServicio(servicio.id);

    setOcupado(null);

    if (resultado.status === 401) return router.push(LOGIN);
    if (!resultado.ok) {
      setErrorGeneral(resultado.mensaje || "No se pudo cambiar el estado");
      return;
    }

    setMensaje(activar ? "Servicio activado" : "Servicio desactivado");
    recargar();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-titulo text-4xl font-semibold text-marron">
            Servicios
          </h1>
          <p className="mt-1 text-sm text-marron-suave">
            {servicios.length} en total
          </p>
        </div>
        <Button onClick={abrirNuevo}>
          <Plus size={16} aria-hidden="true" />
          Nuevo servicio
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {mensaje && <Alert tipo="exito">{mensaje}</Alert>}
        {errorGeneral && <Alert>{errorGeneral}</Alert>}
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-beige-medio bg-crema">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-beige text-marron-suave">
            <tr>
              <th className="px-4 py-3 font-medium">Servicio</th>
              <th className="px-4 py-3 font-medium">Categoría</th>
              <th className="px-4 py-3 font-medium">Precio</th>
              <th className="px-4 py-3 font-medium">Duración</th>
              <th className="px-4 py-3 font-medium">Estado</th>
              <th className="px-4 py-3 text-right font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-beige-medio">
            {servicios.map((servicio) => {
              const activo = servicio.estado === "activo";

              return (
                <tr key={servicio.id} className={activo ? "" : "bg-beige/40"}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-beige-medio">
                        <Foto
                          src={servicio.imagen}
                          alt={servicio.nombre}
                          sizes="48px"
                          conInicial={false}
                        />
                      </div>
                      <span className="font-medium text-marron">
                        {servicio.nombre}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-marron-suave">
                    {servicio.categoria}
                  </td>
                  <td className="px-4 py-3 text-marron">
                    {formatearPrecio(servicio.precio)}
                  </td>
                  <td className="px-4 py-3 text-marron-suave">
                    {formatearDuracion(servicio.duracion)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        activo
                          ? "bg-emerald-50 text-emerald-800"
                          : "bg-stone-200 text-stone-700"
                      }`}
                    >
                      {activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => abrirEdicion(servicio)}
                        aria-label={`Editar ${servicio.nombre}`}
                        title="Editar"
                        className="rounded-full p-2 text-marron-suave transition-colors hover:bg-beige hover:text-marron"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => cambiarEstado(servicio)}
                        disabled={ocupado === servicio.id}
                        aria-label={`${activo ? "Desactivar" : "Activar"} ${servicio.nombre}`}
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
        titulo={modal.servicio ? "Editar servicio" : "Nuevo servicio"}
      >
        <ServicioForm
          servicio={modal.servicio}
          categorias={categorias}
          onGuardado={alGuardar}
          onCancelar={cerrarModal}
        />
      </Modal>
    </div>
  );
}