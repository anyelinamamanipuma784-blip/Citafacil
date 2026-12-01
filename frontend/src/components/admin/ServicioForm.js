"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Foto from "@/components/ui/Foto";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import {
  actualizarServicio,
  crearServicio,
  subirImagenServicio,
} from "@/services/serviciosAdmin";
import { validarServicio } from "@/lib/validaciones";

const LOGIN = "/login?redirect=%2Fadmin%2Fservicios";

export default function ServicioForm({
  servicio,
  categorias,
  onGuardado,
  onCancelar,
}) {
  const router = useRouter();
  const editando = Boolean(servicio);

  const [datos, setDatos] = useState({
    nombre: servicio?.nombre ?? "",
    categoria: servicio?.categoria ?? "",
    descripcion: servicio?.descripcion ?? "",
    precio: servicio ? String(servicio.precio) : "",
    duracion: servicio ? String(servicio.duracion) : "",
    estado: servicio?.estado ?? "activo",
  });
  const [archivo, setArchivo] = useState(null);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  // Vista previa de la foto elegida (se libera al cambiarla o al cerrar)
  const vistaPrevia = useMemo(
    () => (archivo ? URL.createObjectURL(archivo) : null),
    [archivo]
  );
  useEffect(
    () => () => {
      if (vistaPrevia) URL.revokeObjectURL(vistaPrevia);
    },
    [vistaPrevia]
  );

  const cambiar = (evento) => {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  };

  const elegirArchivo = (evento) => {
    setArchivo(evento.target.files?.[0] ?? null);
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    setErrorGeneral("");

    const erroresLocales = validarServicio(datos, archivo);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    setEnviando(true);

    // 1) Si eligió foto nueva, se sube primero y obtenemos su ruta
    let imagen = servicio?.imagen ?? null;
    if (archivo) {
      const subida = await subirImagenServicio(archivo);

      if (subida.status === 401) return router.push(LOGIN);
      if (!subida.ok) {
        setEnviando(false);
        setErrorGeneral(subida.mensaje || "No se pudo subir la imagen");
        return;
      }
      imagen = subida.datos.ruta;
    }

    // 2) Se guarda el servicio
    const cuerpo = {
      nombre: datos.nombre.trim(),
      descripcion: datos.descripcion.trim(),
      categoria: datos.categoria.trim(),
      imagen,
      precio: Number(datos.precio),
      duracion: Number(datos.duracion),
      ...(editando && { estado: datos.estado }),
    };

    const resultado = editando
      ? await actualizarServicio(servicio.id, cuerpo)
      : await crearServicio(cuerpo);

    setEnviando(false);

    if (resultado.status === 401) return router.push(LOGIN);
    if (!resultado.ok) {
      setErrores(resultado.errores || {});
      setErrorGeneral(resultado.mensaje || "No se pudo guardar el servicio");
      return;
    }

    onGuardado(resultado.mensaje);
  };

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      {errorGeneral && <Alert>{errorGeneral}</Alert>}

      <Input
        id="servicio-nombre"
        name="nombre"
        label="Nombre"
        maxLength={100}
        value={datos.nombre}
        onChange={cambiar}
        error={errores.nombre}
      />

      <div>
        <Input
          id="servicio-categoria"
          name="categoria"
          label="Categoría"
          list="categorias-servicio"
          maxLength={50}
          value={datos.categoria}
          onChange={cambiar}
          error={errores.categoria}
        />
        <datalist id="categorias-servicio">
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria} />
          ))}
        </datalist>
      </div>

      <Textarea
        id="servicio-descripcion"
        name="descripcion"
        label="Descripción (opcional)"
        rows={3}
        maxLength={1000}
        value={datos.descripcion}
        onChange={cambiar}
        error={errores.descripcion}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          id="servicio-precio"
          name="precio"
          type="number"
          step="0.01"
          min="0"
          label="Precio (S/)"
          value={datos.precio}
          onChange={cambiar}
          error={errores.precio}
        />
        <Input
          id="servicio-duracion"
          name="duracion"
          type="number"
          step="1"
          min="5"
          label="Duración (minutos)"
          value={datos.duracion}
          onChange={cambiar}
          error={errores.duracion}
        />
      </div>

      {editando && (
        <div>
          <label
            htmlFor="servicio-estado"
            className="mb-1.5 block text-sm font-medium text-marron"
          >
            Estado
          </label>
          <select
            id="servicio-estado"
            name="estado"
            value={datos.estado}
            onChange={cambiar}
            className="w-full rounded-xl border border-beige-medio bg-crema px-4 py-3 text-marron focus:outline-none focus:ring-2 focus:ring-dorado"
          >
            <option value="activo">Activo (visible en el catálogo)</option>
            <option value="inactivo">Inactivo (oculto)</option>
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="servicio-imagen"
          className="mb-1.5 block text-sm font-medium text-marron"
        >
          Foto {editando ? "(deja vacío para conservar la actual)" : "(opcional)"}
        </label>

        {(vistaPrevia || servicio?.imagen) && (
          <div className="relative mb-3 aspect-[4/3] w-48 overflow-hidden rounded-xl border border-beige-medio bg-beige-medio">
            {vistaPrevia ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={vistaPrevia}
                alt="Vista previa de la foto elegida"
                className="h-full w-full object-cover"
              />
            ) : (
              <Foto
                src={servicio.imagen}
                alt={servicio.nombre}
                sizes="192px"
                conInicial={false}
              />
            )}
          </div>
        )}

        <input
          id="servicio-imagen"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={elegirArchivo}
          aria-invalid={errores.imagen ? "true" : "false"}
          className="block w-full text-sm text-marron-suave file:mr-4 file:rounded-full file:border-0 file:bg-beige file:px-4 file:py-2 file:text-sm file:font-medium file:text-marron hover:file:bg-beige-medio"
        />
        <p className="mt-1 text-xs text-marron-suave">
          JPG, PNG o WEBP. Máximo 2 MB.
        </p>
        {errores.imagen && (
          <p className="mt-1 text-sm text-red-700">{errores.imagen}</p>
        )}
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        <Button variante="secundario" onClick={onCancelar}>
          Cancelar
        </Button>
        <Button type="submit" cargando={enviando}>
          {editando ? "Guardar cambios" : "Crear servicio"}
        </Button>
      </div>
    </form>
  );
}