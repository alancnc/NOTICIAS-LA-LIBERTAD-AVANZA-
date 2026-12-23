"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Caso } from "@/lib/anuario";

/** Módulo de detalle: píldoras que se abren a la izquierda, foto grande a la derecha. */
export function Resultados({ casos }: { casos: Caso[] }) {
  const [abierto, setAbierto] = useState(0);

  return (
    <div className="ficha grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative order-first aspect-4/3 lg:order-last lg:aspect-auto lg:min-h-[640px]">
        {casos.map((c, i) => (
          <Image
            key={c.titulo}
            src={c.imagen}
            alt={i === abierto ? c.imagenAlt : ""}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className={`object-cover transition-opacity duration-500 ${i === abierto ? "opacity-100" : "opacity-0"}`}
            style={{ objectPosition: "35% 25%" }}
          />
        ))}
      </div>

      <div className="flex flex-col justify-center gap-3 p-5 sm:p-10">
        {casos.map((c, i) => {
          const activo = i === abierto;
          return (
            <div
              key={c.titulo}
              className={`bg-[rgb(66_66_69/0.72)] ${activo ? "rounded-ficha" : "rounded-chip"}`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={activo}
                  onClick={() => setAbierto(i)}
                  className="flex w-full items-center gap-3 px-5 py-3.5 text-left font-semibold leading-[21px] text-white/90"
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className="flex-none">
                    <circle cx="11" cy="11" r="9.5" />
                    <path d={activo ? "M7 11h8" : "M7 11h8M11 7v8"} />
                  </svg>
                  {c.titulo}
                </button>
              </h3>
              {activo && (
                <dl className="space-y-4 px-5 pb-6 text-[15px] leading-[1.45] text-white/80">
                  {[
                    ["Lo que dijimos", c.dijimos],
                    ["Lo que pasó", c.paso],
                    ["Cómo está hoy", c.hoy],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-semibold text-white">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                  <div>
                    <Link href={`/trabajo/${c.trabajo}`} className="mas">
                      Leer más<span className="sr-only"> sobre {c.titulo}</span>
                    </Link>
                  </div>
                </dl>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
