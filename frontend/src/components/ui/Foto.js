"use client";

import { useState } from "react";
import Image from "next/image";

// Imagen con next/image. Si el archivo no existe:
//  - conInicial=true  -> recuadro beige con la inicial del texto alternativo
//  - conInicial=false -> no muestra nada (el contenedor debe tener su propio fondo)
export default function Foto({
  src,
  alt,
  sizes,
  priority = false,
  conInicial = true,
  className = "",
}) {
  const [fallo, setFallo] = useState(false);

  // Cubre el caso en que la imagen falló antes de que React tomara el control
  const verificar = (img) => {
    if (img && img.complete && img.naturalWidth === 0) setFallo(true);
  };

  if (!src || fallo) {
    if (!conInicial) return null;

    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-beige-medio"
      >
        <span className="font-titulo text-6xl text-dorado" aria-hidden="true">
          {alt.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <Image
      ref={verificar}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={src.startsWith("/uploads/")}
      onError={() => setFallo(true)}
      className={`object-cover ${className}`}
    />
  );
}