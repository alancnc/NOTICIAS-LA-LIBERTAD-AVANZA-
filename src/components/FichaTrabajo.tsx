import Image from "next/image";
import Link from "next/link";
import type { Trabajo } from "@/lib/trabajo";

export function FichaTrabajo({ trabajo: t }: { trabajo: Trabajo }) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-3/2 overflow-hidden rounded-[4px] bg-bruma">
        <Image
          src={t.imagen}
          alt={t.imagenAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          style={{ objectPosition: t.posicion }}
        />
      </div>
      <p className="nota mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-uva">
        {t.tema}
        {t.estado && <span className="estado">{t.estado}</span>}
      </p>
      <h3 className="titulo-3 mt-2 transition-colors group-hover:text-violeta">
        <Link href={`/trabajo/${t.slug}`} className="after:absolute after:inset-0">
          {t.titulo}
        </Link>
      </h3>
      <p className="mt-2 text-[16px] leading-[1.55]">{t.resumen}</p>
    </article>
  );
}
