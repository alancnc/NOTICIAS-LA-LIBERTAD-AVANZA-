import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TarjetaNoticia } from "@/components/TarjetaNoticia";
import { CabeceraPagina, EstadoVacio } from "@/components/ui";
import { CATEGORIAS, MAPA_CATEGORIAS, SITIO } from "@/lib/config";
import { conteoPorCategoria, noticiasPorCategoria } from "@/lib/noticias";

export const revalidate = 60;

export function generateStaticParams() {
  return CATEGORIAS.map((c) => ({ clave: c.clave }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ clave: string }>;
}): Promise<Metadata> {
  const { clave } = await params;
  const categoria = MAPA_CATEGORIAS.get(clave);
  if (!categoria) return { title: "Sección no encontrada" };

  return {
    title: categoria.nombre,
    description: categoria.descripcion,
    alternates: { canonical: `/categoria/${categoria.clave}` },
    openGraph: {
      title: `${categoria.nombre} | ${SITIO.nombre}`,
      description: categoria.descripcion,
      type: "website",
    },
  };
}

export default async function PaginaCategoria({
  params,
}: {
  params: Promise<{ clave: string }>;
}) {
  const { clave } = await params;
  const categoria = MAPA_CATEGORIAS.get(clave);
  if (!categoria) notFound();

  const noticias = noticiasPorCategoria(clave);
  const conteo = conteoPorCategoria();

  return (
    <>
      <CabeceraPagina titulo={categoria.nombre}>{categoria.descripcion}</CabeceraPagina>
      <div className="ancho pb-24">
      <nav className="flex flex-wrap gap-2" aria-label="Filtrar por sección">
        <Link href="/noticias" className="chip">
          Todas
        </Link>
        {CATEGORIAS.filter((c) => c.clave === clave || conteo.has(c.clave)).map((c) => (
          <Link key={c.clave} href={`/categoria/${c.clave}`} aria-current={c.clave === clave ? "page" : undefined} className="chip">
            {c.nombre}
          </Link>
        ))}
      </nav>

      <div className="mt-8">
        {noticias.length === 0 ? (
          <EstadoVacio
            titulo={`Todavía no hay notas en ${categoria.nombre}`}
            mensaje="Mientras tanto, mirá el resto de las novedades."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {noticias.map((n, i) => (
              <TarjetaNoticia key={n.slug} noticia={n} prioridad={i < 3} />
            ))}
          </div>
        )}
      </div>
      </div>
    </>
  );
}
