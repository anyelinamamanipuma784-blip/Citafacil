import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 bg-beige px-4 text-center">
      <p className="font-titulo text-7xl text-dorado">404</p>
      <h1 className="font-titulo text-4xl font-semibold text-marron">
        No encontramos esta página
      </h1>
      <p className="max-w-md text-marron-suave">
        Puede que el enlace esté mal escrito o que el contenido ya no esté
        disponible.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button href="/">Ir al inicio</Button>
        <Button href="/servicios" variante="secundario">
          Ver servicios
        </Button>
      </div>
    </main>
  );
}