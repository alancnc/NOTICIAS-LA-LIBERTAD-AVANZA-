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
      <div className="ancho flex flex-wrap gap-2" role="group" aria-label="Elegí un mes">
        {meses.map((x, i) => (
          <button key={x.mes} type="button" className="pastilla" aria-pressed={i === actual} onClick={() => setActual(i)}>
            {x.mes}
          </button>
        ))}
      </div>

      <div className="mt-12 grid lg:grid-cols-2" aria-live="polite">
        <div className="relative order-last aspect-4/3 lg:aspect-auto lg:min-h-[720px]">
          <Image
            key={m.imagen}
            src={m.imagen}
            alt={m.imagenAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            style={{ objectPosition: m.posicion }}
          />
        </div>
        <div className="flex flex-col justify-end px-[clamp(20px,3.5vw,50px)] pb-10 lg:pb-0">
          <ul className="space-y-6">
            {m.hechos.map((h) => (
              <li key={h.texto} className="parrafo flex gap-5">
                <span className="w-9 flex-none font-bold tabular-nums text-magenta">{h.dia}</span>
                {h.trabajo ? (
                  <Link href={`/trabajo/${h.trabajo}`} className="enlace">
                    {h.texto}
                  </Link>
                ) : (
                  <span>{h.texto}</span>
                )}
              </li>
            ))}
          </ul>
          <h3 className="titular mt-12 lg:text-[min(9vw,130px)]">{m.mes}</h3>
        </div>
      </div>
    </>
  );
}
