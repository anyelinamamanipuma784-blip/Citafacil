"use client";

import Button from "@/components/ui/Button";

export default function ErrorPagina({ reset }) {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 bg-beige px-4 text-center">
      <h1 className="font-titulo text-4xl font-semibold text-marron">
        Algo salió mal
      </h1>
      <p className="max-w-md text-marron-suave">
        No pudimos cargar esta página. Revisa tu conexión e inténtalo de nuevo.
      </p>
      <Button onClick={reset}>Reintentar</Button>
    </main>
  );
}