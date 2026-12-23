import Link from "next/link";
import type { Caso } from "@/lib/anuario";

/** Tres casos en columnas: lo que dijimos, lo que pasó y cómo está hoy. */
export function Resultados({ casos }: { casos: Caso[] }) {
  return (
    <div className="grid gap-x-10 gap-y-14 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto_auto] lg:gap-y-0">
      {casos.map((c) => (
        <article key={c.titulo} className="border-t-2 border-violeta pt-6 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
          <h3 className="titulo-3 mb-6">{c.titulo}</h3>
          {[
            ["Lo que dijimos", c.dijimos],
            ["Lo que pasó", c.paso],
            ["Cómo está hoy", c.hoy],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-filete py-5">
              <h4 className="nota font-bold text-violeta">{k}</h4>
              <p className="mt-1 text-[16px] leading-[1.55]">{v}</p>
            </div>
          ))}
          <p>
            <Link href={`/trabajo/${c.trabajo}`} className="enlace">
              Leer más<span className="sr-only"> sobre {c.titulo}</span>
            </Link>
          </p>
        </article>
      ))}
    </div>
  );
}
