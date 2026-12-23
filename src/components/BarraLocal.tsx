"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SECCIONES = [
  { id: "destacado", etiqueta: "Destacado" },
  { id: "cifras", etiqueta: "En cifras" },
  { id: "lemas", etiqueta: "Ley de Lemas" },
  { id: "resultados", etiqueta: "Resultados" },
  { id: "meses", etiqueta: "Mes a mes" },
  { id: "territorio", etiqueta: "Territorio" },
];

/** Barra de 52px de la portada, fija, con la sección visible subrayada. */
export function BarraLocal({ titulo }: { titulo: string }) {
  const [actual, setActual] = useState("");

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) setActual(e.target.id);
          else setActual((a) => (a === e.target.id ? "" : a));
        }),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    SECCIONES.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, []);

  return (
    <div className="sticky top-0 z-40 bg-carbon/85 backdrop-blur-xl">
      <div className="ancho flex h-[52px] items-center justify-between gap-6">
        <a href="#contenido" className="whitespace-nowrap text-[17px] font-semibold leading-[21px] text-white/80">
          {titulo}
        </a>
        <div className="flex items-center gap-6 text-[12px] leading-none tracking-[-0.12px]">
          <nav className="hidden gap-6 lg:flex" aria-label="Secciones de la portada">
            {SECCIONES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-current={actual === s.id ? "true" : undefined}
                className={`flex h-[52px] items-center border-b transition-colors hover:text-white ${
                  actual === s.id ? "border-polar text-white" : "border-transparent text-white/80"
                }`}
              >
                {s.etiqueta}
              </a>
            ))}
          </nav>
          <Link href="/contacto" className="boton">
            Sumate
          </Link>
        </div>
      </div>
    </div>
  );
}
