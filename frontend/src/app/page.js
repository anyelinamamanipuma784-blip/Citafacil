"use client";

import { useEffect, useState } from "react";
import { obtenerEstadoApi } from "@/services/api";

export default function Home() {
  const [estado, setEstado] = useState("Conectando con el servidor...");
  const [conectado, setConectado] = useState(null);

  useEffect(() => {
    obtenerEstadoApi()
      .then((datos) => {
        setEstado(datos.mensaje);
        setConectado(true);
      })
      .catch(() => {
        setEstado("No se pudo conectar con el backend");
        setConectado(false);
      });
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-beige px-6 text-center">
      <h1 className="font-titulo text-5xl md:text-6xl font-semibold text-marron">
        Maison <span className="text-dorado">Dorée</span>
      </h1>
      <p className="text-marron-suave">Salón de belleza · Reserva tu cita</p>

      <div className="rounded-2xl bg-crema px-6 py-4 shadow-sm border border-beige-medio">
        <p
          className={
            conectado === false ? "text-red-700" : "text-marron"
          }
        >
          {estado}
        </p>
      </div>
    </main>
  );
}