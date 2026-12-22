import Link from "next/link";
import { Hero } from "@/components/Hero";
import { AguilaLLA } from "@/components/Logo";
import { TarjetaNoticia, TarjetaPrincipal, FilaNoticia } from "@/components/TarjetaNoticia";
import { CintaUrgente, EstadoVacio, TituloSeccion } from "@/components/ui";
import { EJES, SITIO } from "@/lib/config";
import { noticiasUrgentes, obtenerNoticias } from "@/lib/noticias";

export const revalidate = 60;

export default function Inicio() {
  const noticias = obtenerNoticias();
  const urgentes = noticiasUrgentes();

  const ordenadas = [
    ...noticias.filter((n) => n.destacada),
    ...noticias.filter((n) => !n.destacada),
  ];
  const [apertura, ...restantes] = ordenadas;
  const columna = restantes.slice(0, 4);
  const grilla = restantes.slice(0, 6);

  return (
    <>
      <Hero />
      <CintaUrgente noticias={urgentes} />

      {/* Presentación */}
      <section className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="vidrio rounded-2xl p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <p className="font-manrope text-xs font-bold uppercase tracking-[0.25em] text-brand">
                Quién soy
              </p>
              <h2 className="font-instrument mt-3 text-3xl leading-tight text-white sm:text-4xl">
                Comprometido con el futuro de {SITIO.provincia}
              </h2>
              <p className="font-inter mt-4 text-base leading-relaxed text-fg-muted">
                Formo parte de {SITIO.espacio} en {SITIO.provincia}. Trabajo para
                que las ideas de la libertad lleguen a cada municipio, con
                presencia permanente en el territorio y propuestas concretas para
                los problemas reales de los misioneros.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/trayectoria"
                  className="font-cabin rounded-[10px] bg-acento px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8f52ff]"
                >
                  Mi trayectoria
                </Link>
                <Link
                  href="/propuestas"
                  className="font-cabin rounded-[10px] border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-acento hover:bg-white/5"
                >
                  Mis propuestas
                </Link>
              </div>
            </div>

            {/*
              PENDIENTE: reemplazar por un retrato de Adrián.
              Mientras no haya foto, se muestra el emblema del espacio.
            */}
            <div className="lg:col-span-2">
              <div className="relative flex aspect-4/5 items-center justify-center overflow-hidden rounded-xl degrade-lla">
                <AguilaLLA className="h-1/2 w-auto opacity-30" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ejes de trabajo */}
      <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="vidrio rounded-2xl p-4 sm:p-6 lg:p-8">
          <TituloSeccion href="/propuestas" enlaceTexto="Ver todas">
            Mis ejes de trabajo
          </TituloSeccion>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EJES.map((e, i) => (
              <Link
                key={e.clave}
                href="/propuestas"
                className="vidrio group rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-acento/60"
              >
                <span className="font-instrument block text-3xl leading-none text-lla-300 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-instrument mt-3 text-xl text-white transition-colors group-hover:text-lla-300">
                  {e.titulo}
                </h3>
                <p className="font-inter mt-2 text-sm leading-relaxed text-fg-muted">
                  {e.resumen}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Novedades */}
      {noticias.length === 0 ? (
        <section className="relative mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <EstadoVacio
            titulo="Todavía no hay novedades publicadas"
            mensaje="Cuando se publique la primera nota va a aparecer acá automáticamente."
          />
        </section>
      ) : (
        <>
          <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="vidrio rounded-2xl p-4 sm:p-6 lg:p-8">
              <TituloSeccion href="/noticias">Últimas novedades</TituloSeccion>
              <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <TarjetaPrincipal noticia={apertura} />
                </div>
                <aside className="lg:col-span-1">
                  <div className="divide-y divide-white/10">
                    {columna.map((n) => (
                      <FilaNoticia key={n.slug} noticia={n} />
                    ))}
                  </div>
                  <Link
                    href="/noticias"
                    className="font-manrope mt-4 block rounded-lg border border-white/15 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:border-acento hover:bg-white/5"
                  >
                    Ver todas las novedades →
                  </Link>
                </aside>
              </div>
            </div>
          </section>

          {grilla.length > 0 && (
            <section className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="vidrio rounded-2xl p-4 sm:p-6 lg:p-8">
                <TituloSeccion href="/noticias">Más actividad</TituloSeccion>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {grilla.map((n) => (
                    <TarjetaNoticia key={n.slug} noticia={n} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Cierre */}
      <section className="relative degrade-lla my-10">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="font-manrope text-xs font-bold uppercase tracking-[0.25em] text-lla-300">
            {SITIO.espacio} · {SITIO.provincia}
          </p>
          <h2 className="font-instrument mx-auto mt-4 max-w-3xl text-3xl leading-tight text-white sm:text-5xl">
            Las ideas se sostienen con trabajo y con gente
          </h2>
          <p className="font-inter mx-auto mt-4 max-w-2xl text-base leading-relaxed text-lla-100">
            Si querés participar de las actividades en tu municipio, acercar una
            propuesta o contarme un problema de tu barrio, escribime.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contacto"
              className="font-cabin rounded-[10px] bg-white px-6 py-3 text-sm font-medium text-lla-900 transition-transform hover:scale-105"
            >
              Escribirme
            </Link>
            <a
              href={SITIO.redes.grupoWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-cabin rounded-[10px] border-2 border-white/40 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Sumate al grupo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
