import type { Metadata } from "next";
import Link from "next/link";
import { EJES, SITIO } from "@/lib/config";

export const metadata: Metadata = {
  title: "Propuestas",
  description:
    "Las propuestas de Adrián Núñez para Misiones: libertad económica, transparencia, instituciones fuertes y trabajo territorial.",
  alternates: { canonical: "/propuestas" },
};

export default function Propuestas() {
  return (
    <>
      <header className="relative degrade-lla">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
          <p className="font-manrope text-xs font-bold uppercase tracking-[0.25em] text-lla-300">
            {SITIO.espacio} · {SITIO.provincia}
          </p>
          <h1 className="font-instrument mt-3 text-4xl text-white sm:text-6xl">
            Mis propuestas
          </h1>
          <p className="font-inter mt-5 max-w-2xl text-base leading-relaxed text-lla-100 sm:text-lg">
            Cuatro ejes de trabajo para una provincia que produzca más, gaste
            mejor y le rinda cuentas a los misioneros.
          </p>
        </div>
      </header>

      <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="space-y-6">
          {EJES.map((e, i) => (
            <section key={e.clave} className="vidrio rounded-2xl p-7 sm:p-9">
              <div className="flex items-start gap-5">
                <span className="font-instrument shrink-0 text-4xl leading-none text-lla-300 tabular-nums sm:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h2 className="font-instrument text-2xl text-white sm:text-3xl">
                    {e.titulo}
                  </h2>
                  <p className="font-inter mt-2 text-base font-medium leading-relaxed text-lla-200">
                    {e.resumen}
                  </p>
                  <p className="font-inter mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
                    {e.detalle}
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-dashed border-acento/50 bg-acento/10 p-6">
          <p className="font-manrope text-xs font-bold uppercase tracking-wider text-lla-300">
            Para revisar
          </p>
          <p className="font-inter mt-2 text-sm leading-relaxed text-fg-muted">
            Estos cuatro ejes reflejan los pilares del espacio en {SITIO.provincia}.
            Conviene revisarlos y reemplazarlos por las propuestas propias de
            Adrián, con el detalle y las prioridades que él quiera destacar.
          </p>
        </div>

        <section className="mt-14 rounded-2xl degrade-lla p-8 text-center sm:p-12">
          <h2 className="font-instrument text-3xl text-white sm:text-4xl">
            ¿Tenés una propuesta para sumar?
          </h2>
          <p className="font-inter mx-auto mt-3 max-w-xl text-base leading-relaxed text-lla-100">
            Las mejores ideas salen de escuchar. Contame qué hace falta en tu
            barrio o en tu municipio.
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
