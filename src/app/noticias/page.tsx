import type { Metadata } from "next";
import Link from "next/link";
import { TarjetaNoticia } from "@/components/TarjetaNoticia";
import { CabeceraPagina, EstadoVacio, Paginacion } from "@/components/ui";
import { CATEGORIAS, NOTICIAS_POR_PAGINA } from "@/lib/config";
import { conteoPorCategoria, obtenerNoticias } from "@/lib/noticias";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Novedades",
  description:
    "Las novedades de La Libertad Avanza Misiones: política, provincia, legislatura, economía, municipios y comunicados.",
  alternates: { canonical: "/noticias" },
};

export default async function PaginaNoticias({
  searchParams,
}: {
  searchParams: Promise<{ pagina?: string }>;
}) {
  const { pagina } = await searchParams;
  const noticias = obtenerNoticias();
  const conteo = conteoPorCategoria();

  const totalPaginas = Math.max(1, Math.ceil(noticias.length / NOTICIAS_POR_PAGINA));
  const numeroPagina = Math.min(
    Math.max(1, Number.parseInt(pagina ?? "1", 10) || 1),
    totalPaginas,
  );
  const desde = (numeroPagina - 1) * NOTICIAS_POR_PAGINA;
  const visibles = noticias.slice(desde, desde + NOTICIAS_POR_PAGINA);

  return (
    <>
      <CabeceraPagina titulo="Novedades" />
      <div className="ancho pb-24">
      <nav className="flex flex-wrap gap-2" aria-label="Filtrar por sección">
        <Link href="/noticias" aria-current="page" className="chip">
          Todas
        </Link>
        {CATEGORIAS.filter((c) => conteo.has(c.clave)).map((c) => (
          <Link key={c.clave} href={`/categoria/${c.clave}`} className="chip">
            {c.nombre}
          </Link>
        ))}
      </nav>

      <div className="mt-8">
        {visibles.length === 0 ? (
          <EstadoVacio
            titulo="Todavía no hay noticias"
            mensaje="Apenas se publique la primera nota va a aparecer en este listado."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibles.map((n, i) => (
              <TarjetaNoticia key={n.slug} noticia={n} prioridad={i < 3} />
            ))}
          </div>
        )}
      </div>

      <Paginacion
        paginaActual={numeroPagina}
        totalPaginas={totalPaginas}
        base="/noticias"
      />
      </div>
    </>
  );
}
