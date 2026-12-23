import Image from "next/image";
import Link from "next/link";
import type { Noticia } from "@/lib/noticias";

export function TarjetaNoticia({ noticia }: { noticia: Noticia }) {
  return (
    <article className="group relative flex flex-col">
      {noticia.imagen && (
        <div className="relative aspect-3/2 overflow-hidden rounded-[4px] bg-bruma">
          <Image src={noticia.imagen} alt={noticia.imagenAlt ?? noticia.titulo} fill sizes="(max-width: 640px) 100vw, 390px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      )}
      <p className="nota mt-5 font-medium text-uva">
        {noticia.categoriaNombre}, {noticia.fechaLegible}
      </p>
      <h2 className="titulo-3 mt-2 transition-colors group-hover:text-violeta">
        <Link href={`/noticias/${noticia.slug}`} className="after:absolute after:inset-0">
          {noticia.titulo}
        </Link>
      </h2>
    </article>
  );
}
