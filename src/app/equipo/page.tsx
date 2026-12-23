import type { Metadata } from "next";
import Image from "next/image";
import { CabeceraPagina, Sumate } from "@/components/ui";
import { MESA_POLITICA, PERFILES } from "@/lib/anuario";

export const metadata: Metadata = {
  title: "Equipo",
  description: "La Mesa Política y los referentes de La Libertad Avanza Misiones.",
  alternates: { canonical: "/equipo" },
};

export default function Equipo() {
  return (
    <>
      <CabeceraPagina titulo="Un equipo que se ve">
        Cada área tiene un responsable con nombre y apellido.
      </CabeceraPagina>

      <section className="ancho seccion grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="titulo-2">Mesa Política</h2>
          <div className="relative mt-8 aspect-3/2 overflow-hidden rounded-[4px]">
            <Image src="/trabajo/mesa-politica.webp" alt="La Mesa Política de La Libertad Avanza Misiones" fill priority sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
          </div>
        </div>
        <dl className="border-t border-violeta">
          {MESA_POLITICA.map((m) => (
            <div key={m.nombre} className="flex items-baseline justify-between gap-6 border-b border-filete py-3">
              <dt className="text-[15px]">{m.area}</dt>
              <dd className="text-right font-semibold text-tinta">{m.nombre}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-bruma">
        <div className="ancho seccion grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {PERFILES.map((p) => (
            <article key={p.nombre}>
              <div className="relative aspect-4/5 overflow-hidden rounded-[4px]">
                <Image src={p.imagen} alt={p.nombre} fill sizes="(max-width: 640px) 100vw, 390px" className="object-cover object-top" />
              </div>
              <h2 className="titulo-3 mt-6">{p.nombre}</h2>
              <p className="nota mt-1 font-medium text-uva">{p.cargo}</p>
              <p className="mt-3 text-[16px] leading-[1.55]">{p.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ancho seccion">
        <h2 className="titulo-2">En los concejos</h2>
        <p className="bajada mt-6">
          Santiago Horianski y Pablo Argañaraz en Posadas, Omar Gómez en Puerto Iguazú y Silvia Lutz en Colonia Wanda.
        </p>
      </section>
      <Sumate />
    </>
  );
}
