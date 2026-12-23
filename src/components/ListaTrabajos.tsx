import Image from "next/image";
import Link from "next/link";
import type { Trabajo } from "@/lib/trabajo";

/** Índice tipográfico: un titular por tema. En escritorio la foto aparece al pasar. */
export function ListaTrabajos({ trabajos }: { trabajos: Trabajo[] }) {
  return (
    <ul>
      {trabajos.map((t) => (
        <li key={t.slug} className="group relative border-t-2 border-crema py-8 sm:py-10">
          <p className="rotulo flex flex-wrap items-center gap-3">
            {t.tema}
            {t.estado && <span className="pastilla py-[3px]">{t.estado}</span>}
          </p>
          <h3 className="titular mt-3 max-w-[13ch] transition-colors group-hover:text-bosque sm:max-w-none lg:max-w-[78%] lg:text-[min(7vw,104px)]">
            <Link href={`/trabajo/${t.slug}`} className="after:absolute after:inset-0 after:z-10">
              {t.titulo}
            </Link>
          </h3>
          <p className="parrafo mt-4">{t.resumen}</p>
          <Image
            src={t.imagen}
            alt=""
            width={600}
            height={600}
            sizes="320px"
            className="pointer-events-none absolute right-0 top-1/2 hidden aspect-4/5 w-[20vw] max-w-[300px] -translate-y-1/2 object-cover opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100 lg:block"
            style={{ objectPosition: t.posicion }}
          />
        </li>
      ))}
    </ul>
  );
}
