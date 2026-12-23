import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CompartirNota } from "@/components/CompartirNota";
import { ListaTrabajos } from "@/components/ListaTrabajos";
import { GraficoInformes } from "@/components/GraficoInformes";
import { Video } from "@/components/Video";
import { SITIO } from "@/lib/config";
import { obtenerTrabajo, obtenerTrabajos } from "@/lib/trabajo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return obtenerTrabajos().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await obtenerTrabajo((await params).slug);
  if (!t) return {};
  return {
    title: t.titulo,
    description: t.resumen,
    alternates: { canonical: `/trabajo/${t.slug}` },
    openGraph: { type: "article", title: t.titulo, description: t.resumen, images: [t.imagen] },
    twitter: { card: "summary_large_image", title: t.titulo, description: t.resumen, images: [t.imagen] },
  };
}

export default async function PaginaTrabajo({ params }: Props) {
  const t = await obtenerTrabajo((await params).slug);
  if (!t) notFound();

  const videoLateral = t.video && !t.videoHorizontal;
  const todos = obtenerTrabajos();
  const i = todos.findIndex((x) => x.slug === t.slug);
  const siguientes = [1, 2, 3].map((n) => todos[(i + n) % todos.length]);

  return (
    <>
      <article>
        <header className="ancho flex min-h-[78svh] flex-col justify-end pb-16 pt-32">
          <p className="rotulo flex flex-wrap items-center gap-3">
            {t.tema}
            {t.estado && <span className="pastilla">{t.estado}</span>}
          </p>
          <h1 className={`mt-6 ${t.titulo.length > 28 ? "titular" : "gigante"}`}>{t.titulo}</h1>
          <p className="parrafo mt-8">{t.resumen}</p>
        </header>

        {t.video && t.videoHorizontal ? (
          <Video src={t.video} titulo={t.videoTitulo ?? t.titulo} className="aspect-video max-h-[92svh] w-full" />
        ) : (
          <div className="relative aspect-4/3 max-h-[92svh] w-full sm:aspect-16/9">
            <Image src={t.imagen} alt={t.imagenAlt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: t.posicion }} />
          </div>
        )}

        {t.cifras.length > 0 && (
          <dl className="ancho flex flex-col gap-x-16 gap-y-10 pt-20 lg:flex-row lg:flex-wrap">
            {t.cifras.map((c) => (
              <div key={c.etiqueta} className="flex max-w-[300px] flex-col-reverse justify-end">
                <dt className="mt-3">{c.etiqueta}</dt>
                <dd className="titular whitespace-nowrap">{c.valor}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="ancho grid gap-16 py-20 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <div className="cuerpo" dangerouslySetInnerHTML={{ __html: t.contenidoHtml }} />
            {t.enlace && (
              <a href={t.enlace} target="_blank" rel="noopener noreferrer" className="boton mt-8">
                {t.enlaceTexto}
              </a>
            )}
          </div>
          {videoLateral && (
            <Video src={t.video!} titulo={t.videoTitulo ?? t.titulo} className="aspect-9/16 w-full max-w-[360px]" />
          )}
        </div>

        {t.cita && (
          <figure className="ancho seccion">
            <blockquote className="titular lg:text-[94px]">“{t.cita}”</blockquote>
            <figcaption className="mt-8">
              {SITIO.nombre}
              {t.citaFecha && `, ${t.citaFecha}`}
            </figcaption>
          </figure>
        )}

        {t.grafico === "informes" && (
          <div className="ancho pb-24">
            <GraficoInformes />
          </div>
        )}

        {t.galeria.length > 0 && (
          <section className="gap-0 sm:columns-2" aria-label="Fotos">
            {t.galeria.map((f) => (
              <Image key={f.src} src={f.src} alt={f.alt} width={1200} height={900} sizes="(max-width: 640px) 100vw, 50vw" className="h-auto w-full break-inside-avoid" />
            ))}
          </section>
        )}

        <div className="ancho">
          <CompartirNota titulo={t.titulo} url={`${SITIO.url}/trabajo/${t.slug}`} />
        </div>
      </article>

      <section className="ancho seccion">
        <h2 className="parrafo mb-10 font-bold">Seguí recorriendo el año.</h2>
        <ListaTrabajos trabajos={siguientes} />
      </section>
    </>
  );
}
