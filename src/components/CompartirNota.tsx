"use client";

import { useState } from "react";

export function CompartirNota({
  titulo,
  url,
}: {
  titulo: string;
  url: string;
}) {
  const [copiado, setCopiado] = useState(false);

  const enlaces = [
    {
      nombre: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${titulo} ${url}`)}`,
    },
    {
      nombre: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ];

  async function copiar() {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <div className="mt-12 flex flex-wrap items-center gap-2 border-t-2 border-crema pt-6">
      <span className="mr-2 font-bold">Compartir</span>
      {enlaces.map((e) => (
        <a key={e.nombre} href={e.href} target="_blank" rel="noopener noreferrer" className="pastilla">
          {e.nombre}
        </a>
      ))}
      <button type="button" onClick={copiar} className="pastilla" aria-live="polite">
        {copiado ? "Enlace copiado" : "Copiar enlace"}
      </button>
    </div>
  );
}
