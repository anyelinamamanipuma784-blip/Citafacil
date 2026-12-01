"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Alert from "@/components/ui/Alert";
import { enlaceWhatsApp } from "@/lib/contacto";

function validar({ nombre, mensaje }) {
  const errores = {};

  if (nombre.trim().length < 2 || nombre.trim().length > 80)
    errores.nombre = "Escribe tu nombre (2 a 80 caracteres)";
  if (mensaje.trim().length < 10)
    errores.mensaje = "Escribe un mensaje de al menos 10 caracteres";
  if (mensaje.trim().length > 500)
    errores.mensaje = "El mensaje no puede superar 500 caracteres";

  return errores;
}

export default function ContactForm({ telefono }) {
  const [datos, setDatos] = useState({ nombre: "", mensaje: "" });
  const [errores, setErrores] = useState({});
  const [abierto, setAbierto] = useState(false);

  const cambiar = (evento) => {
    setDatos({ ...datos, [evento.target.name]: evento.target.value });
    setAbierto(false);
  };

  const enviar = (evento) => {
    evento.preventDefault();

    const erroresLocales = validar(datos);
    setErrores(erroresLocales);
    if (Object.keys(erroresLocales).length > 0) return;

    const texto = `Hola, soy ${datos.nombre.trim()}. ${datos.mensaje.trim()}`;
    window.open(enlaceWhatsApp(telefono, texto), "_blank", "noopener,noreferrer");
    setAbierto(true);
  };

  return (
    <form
      onSubmit={enviar}
      noValidate
      className="flex flex-col gap-5 rounded-2xl border border-beige-medio bg-crema p-6 md:p-8"
    >
      <div>
        <h2 className="font-titulo text-3xl font-semibold text-marron">
          Escríbenos
        </h2>
        <p className="mt-1 text-sm text-marron-suave">
          Al enviar, se abrirá WhatsApp con tu mensaje listo para mandar.
        </p>
      </div>

      {abierto && (
        <Alert tipo="exito">
          Abrimos WhatsApp con tu mensaje. Solo falta que pulses enviar allí.
        </Alert>
      )}

      <Input
        id="contacto-nombre"
        name="nombre"
        label="Tu nombre"
        autoComplete="name"
        maxLength={80}
        value={datos.nombre}
        onChange={cambiar}
        error={errores.nombre}
      />

      <Textarea
        id="contacto-mensaje"
        name="mensaje"
        label="Mensaje"
        rows={5}
        maxLength={500}
        value={datos.mensaje}
        onChange={cambiar}
        error={errores.mensaje}
      />

      <Button type="submit" className="self-start">
        <Send size={16} aria-hidden="true" />
        Enviar por WhatsApp
      </Button>
    </form>
  );
}