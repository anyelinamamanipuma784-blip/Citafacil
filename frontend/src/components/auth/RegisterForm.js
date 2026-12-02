"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Alert from "@/components/ui/Alert";
import { useAuth } from "@/hooks/useAuth";
import { validarRegistro } from "@/lib/validaciones";
import { rutaSegura } from "@/lib/rutas";
import GoogleAuth from "./GoogleAuth";

const INICIAL = {
  nombre: "",
  apellido: "",
  correo: "",
  telefono: "",
  password: "",
  confirmar: "",
};

export default function RegisterForm({ destino }) {
  const router = useRouter();
  const { registrar } = useAuth();

  const [datos, setDatos] = useState(INICIAL);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (evento) => {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    setErrorGeneral("");

    const erroresLocales = validarRegistro(datos);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    setEnviando(true);
    const resultado = await registrar({
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      correo: datos.correo.trim(),
      telefono: datos.telefono.trim(),
      password: datos.password,
    });
    setEnviando(false);

    if (!resultado.ok) {
      setErrores(resultado.errores || {});
      setErrorGeneral(resultado.mensaje || "No se pudo crear la cuenta");
      return;
    }

    router.push(rutaSegura(destino, "/"));
    router.refresh();
  };

  const enlaceLogin = destino
    ? `/login?redirect=${encodeURIComponent(destino)}`
    : "/login";

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      {errorGeneral && <Alert>{errorGeneral}</Alert>}
      <GoogleAuth destino={destino} texto="Registrarme con Google" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          id="nombre"
          name="nombre"
          label="Nombre"
          autoComplete="given-name"
          value={datos.nombre}
          onChange={cambiar}
          error={errores.nombre}
        />
        <Input
          id="apellido"
          name="apellido"
          label="Apellido"
          autoComplete="family-name"
          value={datos.apellido}
          onChange={cambiar}
          error={errores.apellido}
        />
      </div>

      <Input
        id="correo"
        name="correo"
        type="email"
        label="Correo electrónico"
        placeholder="tucorreo@ejemplo.com"
        autoComplete="email"
        value={datos.correo}
        onChange={cambiar}
        error={errores.correo}
      />

      <Input
        id="telefono"
        name="telefono"
        type="tel"
        label="Teléfono (opcional)"
        autoComplete="tel"
        value={datos.telefono}
        onChange={cambiar}
        error={errores.telefono}
      />

      <Input
        id="password"
        name="password"
        type="password"
        label="Contraseña"
        autoComplete="new-password"
        value={datos.password}
        onChange={cambiar}
        error={errores.password}
      />

      <Input
        id="confirmar"
        name="confirmar"
        type="password"
        label="Confirmar contraseña"
        autoComplete="new-password"
        value={datos.confirmar}
        onChange={cambiar}
        error={errores.confirmar}
      />

      <p className="-mt-2 text-xs text-marron-suave">
        Mínimo 8 caracteres, con al menos una letra y un número.
      </p>

      <Button type="submit" cargando={enviando} className="w-full">
        Crear cuenta
      </Button>

      <p className="text-center text-sm text-marron-suave">
        ¿Ya tienes cuenta?{" "}
        <Link
          href={enlaceLogin}
          className="font-medium text-dorado-oscuro hover:underline"
        >
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}