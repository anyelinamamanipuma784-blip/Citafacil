"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Alert from "@/components/ui/Alert";
import { useAuth } from "@/hooks/useAuth";
import { validarLogin } from "@/lib/validaciones";
import { rutaSegura } from "@/lib/rutas";
import GoogleAuth from "./GoogleAuth";

export default function LoginForm({ destino }) {
  const router = useRouter();
  const { login } = useAuth();

  const [datos, setDatos] = useState({ correo: "", password: "" });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (evento) => {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    setErrorGeneral("");

    const erroresLocales = validarLogin(datos);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    setEnviando(true);
    const resultado = await login(datos.correo.trim(), datos.password);
    setEnviando(false);

    if (!resultado.ok) {
      setErrores(resultado.errores || {});
      setErrorGeneral(resultado.mensaje || "No se pudo iniciar sesión");
      return;
    }

    const porDefecto =
      resultado.usuario.rol === "administrador" ? "/admin" : "/";
    router.push(rutaSegura(destino, porDefecto));
    router.refresh();
  };

  const enlaceRegistro = destino
    ? `/registro?redirect=${encodeURIComponent(destino)}`
    : "/registro";

  return (
    <form onSubmit={enviar} noValidate className="flex flex-col gap-5">
      {errorGeneral && <Alert>{errorGeneral}</Alert>}
      <GoogleAuth destino={destino} texto="Iniciar sesión con Google" />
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
        id="password"
        name="password"
        type="password"
        label="Contraseña"
        autoComplete="current-password"
        value={datos.password}
        onChange={cambiar}
        error={errores.password}
      />

      <Button type="submit" cargando={enviando} className="w-full">
        Iniciar sesión
      </Button>

      <p className="text-center text-sm text-marron-suave">
        ¿Aún no tienes cuenta?{" "}
        <Link
          href={enlaceRegistro}
          className="font-medium text-dorado-oscuro hover:underline"
        >
          Regístrate
        </Link>
      </p>
    </form>
  );
}