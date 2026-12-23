"use client";

import { useEffect, useRef, useState } from "react";
import { DEPARTAMENTOS } from "@/lib/misiones";

const MUNICIPIOS = 74;
/** Posadas, de donde sale el pulso (en coordenadas del mapa). */
const ORIGEN = { x: 74, y: 512 };
const DURACION = 2400;

/** Momento, de 0 a 1, en que el pulso llega a cada departamento. */
const LLEGADA = (() => {
  const distancias = DEPARTAMENTOS.map(({ d }) => {
    const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
    const xs = n.filter((_, i) => i % 2 === 0);
    const ys = n.filter((_, i) => i % 2 === 1);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    return Math.hypot(cx - ORIGEN.x, cy - ORIGEN.y);
  });
  const maxima = Math.max(...distancias);
  return distancias.map((x) => x / maxima);
})();

/** Un pulso sale de Posadas y enciende la provincia hasta llegar a los 74 municipios. */
export function MapaPresencia({ children }: { children: React.ReactNode }) {
  const caja = useRef<HTMLDivElement>(null);
  const [avance, setAvance] = useState(1);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cuadro = 0;
    setAvance(0);
    const observador = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observador.disconnect();
        const inicio = performance.now();
        const paso = (ahora: number) => {
          const p = Math.min(Math.max((ahora - inicio) / DURACION, 0), 1);
          setAvance(p);
          if (p < 1) cuadro = requestAnimationFrame(paso);
        };
        cuadro = requestAnimationFrame(paso);
      },
      { threshold: 0.35 },
    );
    observador.observe(caja.current!);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, []);

  return (
    <div className="grid gap-x-20 gap-y-10 lg:grid-cols-2 lg:gap-y-0">
        <h2 className="lg:self-end">
          <span className="sr-only">Presentes en {MUNICIPIOS} municipios</span>
          <span aria-hidden="true">
            <span className="block text-[clamp(120px,17vw,230px)] font-extrabold leading-[0.85] tracking-[-0.06em] tabular-nums text-white">
              {Math.round(avance * MUNICIPIOS)}
            </span>
            <span className="titulo-2 mt-5 block text-white">municipios con presencia</span>
          </span>
        </h2>

      <div ref={caja} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <svg viewBox="-4 -4 586 716" className="mx-auto max-h-[620px] w-full" role="img" aria-label="Mapa de Misiones con los 17 departamentos encendidos">
          <clipPath id="provincia">
            {DEPARTAMENTOS.map((x) => (
              <path key={x.clave} d={x.d} />
            ))}
          </clipPath>
          {DEPARTAMENTOS.map((x, i) => (
            <path
              key={x.clave}
              d={x.d}
              className={`stroke-violeta stroke-3 transition-[fill] duration-500 ${avance >= LLEGADA[i] ? "fill-white" : "fill-uva"}`}
            />
          ))}
          <g clipPath="url(#provincia)" className="fill-none stroke-malva">
            <circle cx={ORIGEN.x} cy={ORIGEN.y} r="720" className="pulso" />
            <circle cx={ORIGEN.x} cy={ORIGEN.y} r="720" className="pulso pulso-eco" />
          </g>
        </svg>
      </div>

      <div>{children}</div>
    </div>
  );
}
