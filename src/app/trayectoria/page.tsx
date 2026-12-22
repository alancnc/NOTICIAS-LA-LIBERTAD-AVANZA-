import type { Metadata } from "next";
import Link from "next/link";
import { AguilaLLA } from "@/components/Logo";
import { EJES, SITIO } from "@/lib/config";

export const metadata: Metadata = {
  title: "Trayectoria",
  description:
    "Quién es Adrián Núñez: su recorrido, su trabajo territorial y su compromiso con Misiones junto a La Libertad Avanza.",
  alternates: { canonical: "/trayectoria" },
};

/**
 * PENDIENTE DE CONTENIDO REAL
 * Los bloques marcados abajo esperan la biografía y los hitos que
 * tiene que aportar Adrián. No se inventan datos personales.
 */
const HITOS_PENDIENTES = true;

export default function Trayectoria() {
  return (
    <>
      <header className="relative degrade-lla">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <AguilaLLA className="mx-auto h-20 w-auto" />
          <p className="font-manrope mt-6 text-xs font-bold uppercase tracking-[0.25em] text-lla-300">
            {SITIO.espacio} · {SITIO.provincia}
          </p>
          <h1 className="font-instrument mt-3 text-4xl text-white sm:text-6xl">
            Mi trayectoria
          </h1>
          <p className="font-inter mx-auto mt-5 max-w-2xl text-base leading-relaxed text-lla-100 sm:text-lg">
            Quién soy, de dónde vengo y por qué decidí comprometerme con el
            futuro de {SITIO.provincia}.
          </p>
        </div>
      </header>

      <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6">
        {/* Presentación */}
        <section className="vidrio rounded-2xl p-7 sm:p-10">
          <h2 className="font-instrument text-3xl text-white sm:text-4xl">
            Quién soy
          </h2>

          {HITOS_PENDIENTES ? (
            <div className="mt-6 rounded-xl border border-dashed border-acento/50 bg-acento/10 p-6">
              <p className="font-manrope text-xs font-bold uppercase tracking-wider text-lla-300">
                Sección en preparación
              </p>
              <p className="font-inter mt-2 text-sm leading-relaxed text-fg-muted">
                Acá va la biografía de Adrián: de dónde es, a qué se dedica, cómo
                llegó a la política y qué lo motiva. Este bloque se reemplaza por
                el texto definitivo apenas esté disponible.
              </p>
            </div>
          ) : null}

          <p className="font-inter mt-6 text-base leading-relaxed text-fg-muted">
            Formo parte de {SITIO.espacio} en {SITIO.provincia}. Desde ese
            espacio trabajo para que las ideas de la libertad lleguen a cada
            municipio, con presencia permanente en el territorio y propuestas
            concretas para los problemas reales de los misioneros.
          </p>
        </section>

        {/* Línea de tiempo */}
        <section className="mt-14">
          <h2 className="font-instrument text-3xl text-white sm:text-4xl">
            Mi recorrido
          </h2>

          <div className="mt-6 rounded-xl border border-dashed border-acento/50 bg-acento/10 p-6">
            <p className="font-manrope text-xs font-bold uppercase tracking-wider text-lla-300">
              Sección en preparación
            </p>
            <p className="font-inter mt-2 text-sm leading-relaxed text-fg-muted">
              Esta sección va a mostrar los hitos del recorrido de Adrián —
              formación, actividad profesional, militancia, cargos y proyectos
              impulsados — ordenados por año. Falta el detalle para cargarla.
            </p>
          </div>
        </section>

        {/* Convicciones: toman los ejes de trabajo */}
        <section className="mt-14">
          <h2 className="font-instrument text-3xl text-white sm:text-4xl">
            En qué creo
          </h2>
          <p className="font-inter mt-3 text-base leading-relaxed text-fg-muted">
            Estas son las convicciones que ordenan mi trabajo y las propuestas
            que impulso para la provincia.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {EJES.map((e) => (
              <div
                key={e.clave}
                className="vidrio rounded-xl p-6 transition-colors hover:border-acento/60"
              >
                <h3 className="font-instrument text-lg text-lla-300">
                  {e.titulo}
                </h3>
                <p className="font-inter mt-2.5 text-sm leading-relaxed text-fg-muted">
                  {e.resumen}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/propuestas"
            className="font-manrope mt-6 inline-block text-sm font-semibold text-brand transition-opacity hover:opacity-70"
          >
            Ver las propuestas en detalle →
          </Link>
        </section>

        {/* Cierre */}
        <section className="mt-16 rounded-2xl degrade-lla p-8 text-center sm:p-12">
          <h2 className="font-instrument text-3xl text-white sm:text-4xl">
            ¿Querés que trabajemos juntos?
          </h2>
          <p className="font-inter mx-auto mt-3 max-w-xl text-base leading-relaxed text-lla-100">
            Si compartís estas ideas y querés sumarte a las actividades en tu
            municipio, escribime. Nos ponemos en contacto.
          </p>
          <Link
            href="/contacto"
            className="font-cabin mt-7 inline-block rounded-[10px] bg-white px-7 py-3 text-sm font-medium text-lla-900 transition-transform hover:scale-105"
          >
            Escribirme
          </Link>
        </section>
      </div>
    </>
  );
}
