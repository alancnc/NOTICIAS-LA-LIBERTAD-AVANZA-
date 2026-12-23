import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
        <header className="ancho pb-12 pt-14 sm:pt-20">
          <p className="nota flex flex-wrap items-center gap-3 font-medium text-uva">
            <Link href="/trabajo" className="enlace">
              Trabajo {SITIO.anio}
            </Link>
            {t.tema}
            {t.estado && <span className="estado">{t.estado}</span>}
          </p>
          <h1 className="titulo-1 mt-6 max-w-[15em] text-tinta">{t.titulo}</h1>
          <p className="bajada mt-6">{t.resumen}</p>
        </header>

        <div className="ancho">
          {t.video && t.videoHorizontal ? (
            <Video src={t.video} titulo={t.videoTitulo ?? t.titulo} className="aspect-video w-full" />
          ) : (
            <div className="relative aspect-3/2 overflow-hidden rounded-[4px] sm:aspect-16/9">
              <Image src={t.imagen} alt={t.imagenAlt} fill priority sizes="(max-width: 1280px) 100vw, 1200px" className="object-cover" style={{ objectPosition: t.posicion }} />
            </div>
          )}
        </div>

        <div className="ancho grid gap-x-20 gap-y-14 py-16 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <div className="cuerpo" dangerouslySetInnerHTML={{ __html: t.contenidoHtml }} />
            {t.enlace && (
              <a href={t.enlace} target="_blank" rel="noopener noreferrer" className="boton mt-8">
                {t.enlaceTexto}
              </a>
            )}
            {t.cita && (
              <figure className="mt-14 border-t-2 border-violeta pt-6">
                <blockquote className="max-w-[24em] text-[clamp(22px,2.4vw,30px)] font-bold leading-[1.3] tracking-[-0.02em] text-violeta">
                  “{t.cita}”
                </blockquote>
                <figcaption className="nota mt-4">
                  {SITIO.nombre}
                  {t.citaFecha && `, ${t.citaFecha}`}
                </figcaption>
              </figure>
            )}
          </div>
          {(t.cifras.length > 0 || videoLateral) && (
            <aside>
              {t.cifras.length > 0 && (
                <dl className="border-t border-violeta">
                  {t.cifras.map((c) => (
                    <div key={c.etiqueta} className="flex flex-col-reverse border-b border-filete py-6">
                      <dt className="mt-2 text-[15px] leading-[1.5]">{c.etiqueta}</dt>
                      <dd className="cifra text-[40px]">{c.valor}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {videoLateral && (
                <Video src={t.video!} titulo={t.videoTitulo ?? t.titulo} className="mt-10 aspect-9/16 w-full max-w-[320px]" />
              )}
            </aside>
          )}
        </div>

        {t.grafico === "informes" && (
          <div className="ancho pb-16">
            <GraficoInformes />
          </div>
        )}

        {t.galeria.length > 0 && (
          <section className="ancho gap-5 pb-16 sm:columns-2" aria-label="Fotos">
            {t.galeria.map((f) => (
              <Image key={f.src} src={f.src} alt={f.alt} width={1200} height={900} sizes="(max-width: 640px) 100vw, 590px" className="mb-5 h-auto w-full break-inside-avoid rounded-[4px]" />
            ))}
          </section>
        )}

        <div className="ancho pb-16">
          <CompartirNota titulo={t.titulo} url={`${SITIO.url}/trabajo/${t.slug}`} />
        </div>
      </article>

      <section className="bg-bruma">
        <div className="ancho seccion">
          <h2 className="titulo-2 mb-10">Otros temas</h2>
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {siguientes.map((x) => (
              <FichaTrabajo key={x.slug} trabajo={x} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
