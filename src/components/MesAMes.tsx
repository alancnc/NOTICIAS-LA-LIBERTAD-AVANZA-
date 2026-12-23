"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Mes } from "@/lib/anuario";

export function MesAMes({ meses }: { meses: Mes[] }) {
  const [actual, setActual] = useState(meses.length - 1);
  const m = meses[actual];

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Elegí un mes">
        {meses.map((x, i) => (
          <button key={x.mes} type="button" className="chip" aria-pressed={i === actual} onClick={() => setActual(i)}>
            {x.mes}
          </button>
        ))}
      </div>

      <div className="ficha mt-8 grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" aria-live="polite">
        <div className="relative aspect-4/3 lg:aspect-auto lg:min-h-[560px]">
          <Image
            key={m.imagen}
            src={m.imagen}
            alt={m.imagenAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-cover"
            style={{ objectPosition: m.posicion }}
          />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10">
          <h3 className="titular">{m.mes}</h3>
          <ul className="mt-6 space-y-5">
            {m.hechos.map((h) => (
              <li key={h.texto} className="flex gap-4">
                <span className="w-9 flex-none font-semibold tabular-nums text-acero">{h.dia}</span>
                <span>
                  {h.trabajo ? (
                    <Link href={`/trabajo/${h.trabajo}`} className="mas">
                      {h.texto}
                    </Link>
                  ) : (
                    h.texto
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
