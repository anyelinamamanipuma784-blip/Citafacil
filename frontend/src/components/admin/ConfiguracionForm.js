"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { guardarConfiguracion } from "@/services/admin";
import { validarConfiguracion } from "@/lib/validaciones";

export default function ConfiguracionForm({ inicial }) {
  const router = useRouter();
  const [datos, setDatos] = useState({
    nombre_salon: inicial.nombre_salon,
    direccion: inicial.direccion,
    telefono: inicial.telefono,
    correo: inicial.correo,
    horario_atencion: inicial.horario_atencion,
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (evento) => {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
    setMensaje("");
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    setErrorGeneral("");
    setMensaje("");

    const erroresLocales = validarConfiguracion(datos);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    setEnviando(true);
    const resultado = await guardarConfiguracion({
      nombre_salon: datos.nombre_salon.trim(),
      direccion: datos.direccion.trim(),
      telefono: datos.telefono.trim(),
      correo: datos.correo.trim(),
      horario_atencion: datos.horario_atencion.trim(),
    });
    setEnviando(false);

    if (resultado.status === 401) {
      return router.push("/login?redirect=%2Fadmin%2Fconfiguracion");
    }
    if (!resultado.ok) {
      setErrores(resultado.errores || {});
      setErrorGeneral(resultado.mensaje || "No se pudo guardar");
      return;
    }

    setMensaje("Datos del salón actualizados. Ya se ven en Inicio, Contacto y el pie de página.");
    router.refresh();
  };

  return (
    <form
      onSubmit={enviar}
      noValidate
      className="mt-6 flex max-w-2xl flex-col gap-5 rounded-2xl border border-beige-medio bg-crema p-6 md:p-8"
    >
      {mensaje && <Alert tipo="exito">{mensaje}</Alert>}
      {errorGeneral && <Alert>{errorGeneral}</Alert>}

      <Input id="cfg-nombre" name="nombre_salon" label="Nombre del salón" maxLength={100}
        value={datos.nombre_salon} onChange={cambiar} error={errores.nombre_salon} />
      <Input id="cfg-direccion" name="direccion" label="Dirección" maxLength={200}
        value={datos.direccion} onChange={cambiar} error={errores.direccion} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input id="cfg-telefono" name="telefono" type="tel" label="Teléfono"
          value={datos.telefono} onChange={cambiar} error={errores.telefono} />
        <Input id="cfg-correo" name="correo" type="email" label="Correo"
          value={datos.correo} onChange={cambiar} error={errores.correo} />
      </div>
      <Input id="cfg-horario" name="horario_atencion" label="Horario de atención" maxLength={200}
        value={datos.horario_atencion} onChange={cambiar} error={errores.horario_atencion} />

      <div className="flex justify-end">
        <Button type="submit" cargando={enviando}>Guardar cambios</Button>
      </div>
    </form>
  );
}