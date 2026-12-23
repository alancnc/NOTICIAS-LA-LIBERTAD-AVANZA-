import Link from "next/link";
import type { Noticia } from "@/lib/noticias";

/** Fila de novedad: fecha, titular y copete. */
export function TarjetaNoticia({ noticia }: { noticia: Noticia }) {
  return (
    <article className="group relative border-t-2 border-crema py-10">
      <p className="rotulo">
        {noticia.categoriaNombre}, {noticia.fechaLegible}
      </p>
      <h2 className="titular-chico mt-3 max-w-[26ch] transition-colors group-hover:text-bosque">
        <Link href={`/noticias/${noticia.slug}`} className="after:absolute after:inset-0">
          {noticia.titulo}
        </Link>
      </h2>
      {noticia.bajada && <p className="parrafo mt-4">{noticia.bajada}</p>}
    </article>
  );
}
