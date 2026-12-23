import Link from "next/link";
import type { Caso } from "@/lib/anuario";

/** Tres casos, uno abajo del otro: lo que dijimos, lo que pasó y cómo está. */
export function Resultados({ casos }: { casos: Caso[] }) {
  return (
    <div>
      {casos.map((c, i) => (
        <article key={c.titulo} className={`py-14 ${["", "lg:pl-[16%]", "lg:pl-[32%]"][i]}`}>
          <h3 className="titular-chico">{c.titulo}</h3>
          <dl className="parrafo mt-6 space-y-5">
            {[
              ["Lo que dijimos", c.dijimos],
              ["Lo que pasó", c.paso],
              ["Cómo está hoy", c.hoy],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="rotulo font-bold">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
          </dl>
          <Link href={`/trabajo/${c.trabajo}`} className="enlace mt-6 inline-block">
            Leer más<span className="sr-only"> sobre {c.titulo}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}
