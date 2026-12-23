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
          <button key={x.mes} type="button" className="opcion" aria-pressed={i === actual} onClick={() => setActual(i)}>
            {x.mes}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-16" aria-live="polite">
        <div className="relative aspect-3/2 overflow-hidden rounded-[4px] bg-bruma">
          <Image key={m.imagen} src={m.imagen} alt={m.imagenAlt} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" style={{ objectPosition: m.posicion }} />
        </div>
        <div>
          <h3 className="titulo-2">{m.mes}</h3>
          <ul className="mt-6">
            {m.hechos.map((h) => (
              <li key={h.texto} className="flex gap-5 border-t border-filete py-4">
                <span className="w-8 flex-none font-bold tabular-nums text-violeta">{h.dia}</span>
                {h.trabajo ? (
                  <Link href={`/trabajo/${h.trabajo}`} className="text-tinta hover:text-violeta hover:underline hover:underline-offset-4">
                    {h.texto}
                  </Link>
                ) : (
                  <span>{h.texto}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
