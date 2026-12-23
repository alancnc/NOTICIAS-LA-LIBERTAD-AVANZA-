import Image from "next/image";
import Link from "next/link";
import type { Noticia } from "@/lib/noticias";
import { AguilaLLA } from "./Logo";

export function TarjetaNoticia({
  noticia,
  prioridad = false,
}: {
  noticia: Noticia;
  prioridad?: boolean;
}) {
  return (
    <article className="ficha group flex flex-col">
      <div className="relative aspect-16/10 overflow-hidden bg-control">
        {noticia.imagen ? (
          <Image
            src={noticia.imagen}
            alt={noticia.imagenAlt ?? noticia.titulo}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            priority={prioridad}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <AguilaLLA className="absolute inset-0 m-auto h-20 w-auto opacity-30" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[14px] leading-[18px] text-acero">{noticia.categoriaNombre}</p>
        <h2 className="mt-2 text-[21px] font-semibold leading-[1.19] tracking-normal">
          <Link href={`/noticias/${noticia.slug}`} className="after:absolute after:inset-0">
            {noticia.titulo}
          </Link>
        </h2>
        <p className="mt-auto pt-5 text-[14px] text-acero">{noticia.fechaLegible}</p>
      </div>
    </article>
  );
}
