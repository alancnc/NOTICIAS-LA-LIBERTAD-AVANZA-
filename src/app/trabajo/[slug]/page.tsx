import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CompartirNota } from "@/components/CompartirNota";
import { FichaTrabajo } from "@/components/FichaTrabajo";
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
        <header className="ancho pb-12 pt-16 sm:pt-24">
          {t.estado && <p className="estado mb-5">{t.estado}</p>}
          <h1 className="titular-hero max-w-5xl">{t.titulo}</h1>
          <p className="mt-6 max-w-2xl text-[21px] leading-[1.38] text-polar/80">{t.resumen}</p>
        </header>

        <div className="ancho">
          {t.video && t.videoHorizontal ? (
            <Video src={t.video} titulo={t.videoTitulo ?? t.titulo} className="aspect-video w-full" />
          ) : (
          <div className="ficha aspect-4/3 sm:aspect-16/9">
            <Image src={t.imagen} alt={t.imagenAlt} fill priority sizes="(max-width: 1240px) 100vw, 1160px" className="object-cover" style={{ objectPosition: t.posicion }} />
          </div>
          )}
        </div>

        {t.cifras.length > 0 && (
          <dl className="ancho grid gap-10 pt-16 sm:grid-cols-2 lg:flex lg:justify-between">
            {t.cifras.map((c) => (
              <div key={c.etiqueta} className="flex max-w-[260px] flex-col-reverse justify-end">
                <dt className="mt-3 text-polar/80">{c.etiqueta}</dt>
                <dd className="cifra whitespace-nowrap">{c.valor}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="ancho grid gap-14 py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <div>
            <div className="cuerpo max-w-[680px]" dangerouslySetInnerHTML={{ __html: t.contenidoHtml }} />
            {t.enlace && (
              <a href={t.enlace} target="_blank" rel="noopener noreferrer" className="boton mt-8">
                {t.enlaceTexto}
              </a>
            )}
          </div>
          {(t.cita || videoLateral) && (
            <aside className="space-y-10">
              {videoLateral && <Video src={t.video!} titulo={t.videoTitulo ?? t.titulo} className="w-full max-w-[380px]" />}
              {t.cita && (
                <figure>
                  <blockquote className="titular-chico">“{t.cita}”</blockquote>
                  <figcaption className="mt-4 text-acero">
                    {SITIO.nombre}
                    {t.citaFecha && `, ${t.citaFecha}`}
                  </figcaption>
                </figure>
              )}
            </aside>
          )}
        </div>

        {t.grafico === "informes" && (
          <div className="ancho pb-16">
            <div className="ficha p-6 sm:p-12">
              <GraficoInformes />
            </div>
          </div>
        )}

        {t.galeria.length > 0 && (
          <section className="ancho pb-16" aria-label="Fotos">
            <div className="gap-5 space-y-5 sm:columns-2">
              {t.galeria.map((f) => (
                <Image key={f.src} src={f.src} alt={f.alt} width={1200} height={900} sizes="(max-width: 640px) 100vw, 580px" className="h-auto w-full rounded-ficha" />
              ))}
            </div>
          </section>
        )}

        <div className="ancho">
          <CompartirNota titulo={t.titulo} url={`${SITIO.url}/trabajo/${t.slug}`} />
        </div>
      </article>

      <section className="ancho seccion">
        <h2 className="titular mb-8">Seguí recorriendo el año</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siguientes.map((x) => (
            <FichaTrabajo key={x.slug} trabajo={x} />
          ))}
        </div>
      </section>
    </>
  );
}
