"use client";

import { useState } from "react";
import Image from "next/image";

export default function ServiceImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}) {
  const [fallo, setFallo] = useState(false);

  if (!src || fallo) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-beige-medio"
      >
        <span
          className="font-titulo text-6xl text-dorado"
          aria-hidden="true"
        >
          {alt.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFallo(true)}
      className={`object-cover ${className}`}
    />
  );
}