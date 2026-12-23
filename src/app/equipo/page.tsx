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

      <div className="ancho">
        <div className="ficha aspect-4/3 sm:aspect-21/9">
          <Image src="/trabajo/mesa-politica.webp" alt="La Mesa Política de La Libertad Avanza Misiones" fill priority sizes="(max-width: 1240px) 100vw, 1160px" className="object-cover object-[50%_55%]" />
        </div>
      </div>

      <section className="ancho seccion">
        <h2 className="titular">Mesa Política</h2>
        <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
          {MESA_POLITICA.map((m) => (
            <div key={m.nombre} className="flex justify-between gap-6 border-b border-control py-4">
              <dt className="text-acero">{m.area}</dt>
              <dd className="text-right font-semibold">{m.nombre}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="ancho grid gap-5 lg:grid-cols-3">
        {PERFILES.map((p) => (
          <article key={p.nombre} className="ficha">
            <div className="relative aspect-4/5">
              <Image src={p.imagen} alt={p.nombre} fill sizes="(max-width: 1024px) 100vw, 380px" className="object-cover object-top" />
            </div>
            <div className="p-6">
              <h2 className="titular-chico">{p.nombre}</h2>
              <p className="mt-1 text-acero">{p.cargo}</p>
              <p className="mt-4 text-polar/80">{p.texto}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="ancho seccion">
        <h2 className="titular">En los concejos</h2>
        <p className="mt-6 max-w-2xl text-[21px] leading-[1.38] text-polar/80">
          Santiago Horianski y Pablo Argañaraz en Posadas, Omar Gómez en Puerto Iguazú y Silvia Lutz en Colonia Wanda.
        </p>
      </section>
      <Sumate />
    </>
  );
}
