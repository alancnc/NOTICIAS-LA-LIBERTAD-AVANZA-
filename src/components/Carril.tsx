"use client";

import { useRef } from "react";

/** Carril horizontal nativo con botones de anterior y siguiente. */
export function Carril({ etiqueta, children }: { etiqueta: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mover = (sentido: 1 | -1) => {
    const el = ref.current;
    const ficha = el?.firstElementChild as HTMLElement | null;
    if (el && ficha) el.scrollBy({ left: sentido * (ficha.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <>
      <div ref={ref} className="carril" role="region" aria-label={etiqueta} tabIndex={0}>
        {children}
      </div>
      <div className="ancho mt-6 flex justify-end gap-3">
        {([-1, 1] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => mover(s)}
            aria-label={s < 0 ? "Anterior" : "Siguiente"}
            className="grid size-11 place-items-center rounded-full bg-control text-white/80 transition-colors hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={s < 0 ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} />
            </svg>
          </button>
        ))}
      </div>
    </>
  );
}
