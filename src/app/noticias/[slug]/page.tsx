import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TarjetaNoticia } from "@/components/TarjetaNoticia";
import { CompartirNota } from "@/components/CompartirNota";
import { SITIO } from "@/lib/config";
import {
  extracto,
  noticiasRelacionadas,
  obtenerNoticia,
  obtenerSlugs,
} from "@/lib/noticias";

export const revalidate = 60;

export function generateStaticParams() {
  return obtenerSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const noticia = await obtenerNoticia(slug);
  if (!noticia) return { title: "Nota no encontrada" };

  const descripcion = extracto(noticia);
  const url = `${SITIO.url}/noticias/${noticia.slug}`;

  return {
    title: noticia.titulo,
    description: descripcion,
    alternates: { canonical: `/noticias/${noticia.slug}` },
    openGraph: {
      type: "article",
      url,
      title: noticia.titulo,
      description: descripcion,
      siteName: SITIO.nombre,
      locale: SITIO.locale,
      publishedTime: noticia.fecha,
      authors: [noticia.autor],
      section: noticia.categoriaNombre,
      tags: noticia.etiquetas,
      ...(noticia.imagen ? { images: [{ url: noticia.imagen }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: noticia.titulo,
      description: descripcion,
      ...(noticia.imagen ? { images: [noticia.imagen] } : {}),
    },
  };
}

export default async function PaginaNota({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const noticia = await obtenerNoticia(slug);
  if (!noticia) notFound();

  const relacionadas = noticiasRelacionadas(noticia, 3);
  const url = `${SITIO.url}/noticias/${noticia.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: noticia.titulo,
    description: extracto(noticia),
    datePublished: noticia.fecha,
    dateModified: noticia.fecha,
    author: { "@type": "Organization", name: noticia.autor },
    publisher: {
      "@type": "Organization",
      name: SITIO.nombre,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: noticia.categoriaNombre,
    inLanguage: SITIO.idioma,
    ...(noticia.imagen ? { image: [noticia.imagen] } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="mx-auto max-w-[860px] px-5 pb-10 pt-16 sm:pt-24">
          <p className="text-acero">
            <Link href={`/categoria/${noticia.categoria}`} className="mas text-acero">
              {noticia.categoriaNombre}
            </Link>
            <span className="ml-4">
              <time dateTime={noticia.fecha}>{noticia.fechaLegible}</time>
            </span>
          </p>
          <h1 className="titular mt-4">{noticia.titulo}</h1>
          {noticia.bajada && (
            <p className="mt-6 text-[21px] leading-[1.38] text-polar/80">{noticia.bajada}</p>
          )}
        </header>

        {noticia.imagen && (
          <figure className="ancho">
            <div className="ficha aspect-16/9">
              <Image src={noticia.imagen} alt={noticia.imagenAlt ?? noticia.titulo} fill sizes="(max-width: 1240px) 100vw, 1160px" priority className="object-cover" />
            </div>
            {noticia.credito && <figcaption className="mt-3 text-[14px] text-acero">{noticia.credito}</figcaption>}
          </figure>
        )}

        <div className="mx-auto max-w-[720px] px-5 py-14">
          <div className="cuerpo" dangerouslySetInnerHTML={{ __html: noticia.contenidoHtml }} />
          <CompartirNota titulo={noticia.titulo} url={url} />
        </div>
      </article>

      {relacionadas.length > 0 && (
        <section className="ancho pb-24">
          <h2 className="titular mb-8">Seguí leyendo</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relacionadas.map((n) => (
              <TarjetaNoticia key={n.slug} noticia={n} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
