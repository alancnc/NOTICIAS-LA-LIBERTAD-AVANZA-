import Image from "next/image";
import Link from "next/link";
import type { Trabajo } from "@/lib/trabajo";

/** Ficha negra: foto arriba, texto abajo, sin sombras. */
export function FichaTrabajo({
  trabajo: t,
  className = "",
}: {
  trabajo: Trabajo;
  className?: string;
}) {
  return (
    <article className={`ficha group flex flex-col ${className}`}>
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={t.imagen}
          alt={t.imagenAlt}
          fill
          sizes="(max-width: 640px) 90vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          style={{ objectPosition: t.posicion }}
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[14px] leading-[18px] text-acero">{t.tema}</p>
        <h3 className="titular-chico mt-2">
          <Link href={`/trabajo/${t.slug}`} className="after:absolute after:inset-0">
            {t.titulo}
          </Link>
        </h3>
        <p className="mt-3 text-polar/80">{t.resumen}</p>
        {t.estado && (
          <p className="mt-auto pt-5">
            <span className="estado">{t.estado}</span>
          </p>
        )}
      </div>
    </article>
  );
}
