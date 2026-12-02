"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Alert from "@/components/ui/Alert";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";
import { actualizarPerfil } from "@/services/admin";
import { validarPerfil } from "@/lib/validaciones";

export default function PerfilForm({ usuario }) {
  const router = useRouter();
  const { refrescar } = useAuth();

  const [datos, setDatos] = useState({
    nombre: usuario.nombre,
    apellido: usuario.apellido,
    telefono: usuario.telefono ?? "",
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

    const erroresLocales = validarPerfil(datos);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    setEnviando(true);
    const resultado = await actualizarPerfil(usuario.id, {
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      telefono: datos.telefono.trim(),
    });
    setEnviando(false);

    if (resultado.status === 401) {
      return router.push("/login?redirect=%2Fperfil");
    }
    if (!resultado.ok) {
      setErrores(resultado.errores || {});
      setErrorGeneral(resultado.mensaje || "No se pudo actualizar el perfil");
      return;
    }

    setMensaje("Perfil actualizado correctamente");
    await refrescar(); // actualiza el saludo del menú
    router.refresh();
  };

  return (
    <form onSubmit={enviar} noValidate className="mt-8 flex flex-col gap-5">
      <h2 className="font-titulo text-2xl font-semibold text-marron">Editar mis datos</h2>

      {mensaje && <Alert tipo="exito">{mensaje}</Alert>}
      {errorGeneral && <Alert>{errorGeneral}</Alert>}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input id="perfil-nombre" name="nombre" label="Nombre" maxLength={80}
          value={datos.nombre} onChange={cambiar} error={errores.nombre} />
        <Input id="perfil-apellido" name="apellido" label="Apellido" maxLength={80}
          value={datos.apellido} onChange={cambiar} error={errores.apellido} />
      </div>

      <Input id="perfil-telefono" name="telefono" type="tel" label="Teléfono (opcional)"
        value={datos.telefono} onChange={cambiar} error={errores.telefono} />

      <div className="flex justify-end">
        <Button type="submit" cargando={enviando}>Guardar cambios</Button>
      </div>
    </form>
  );
}