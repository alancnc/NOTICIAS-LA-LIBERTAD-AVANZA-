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

      <div className="relative aspect-4/3 max-h-[92svh] w-full sm:aspect-16/9">
        <Image src="/trabajo/mesa-politica.webp" alt="La Mesa Política de La Libertad Avanza Misiones" fill priority sizes="100vw" className="object-cover object-[50%_55%]" />
      </div>

      <section className="ancho seccion">
        <h2 className="titular">Mesa Política</h2>
        <dl className="mt-12">
          {MESA_POLITICA.map((m) => (
            <div key={m.nombre} className="grid gap-1 border-t-2 border-crema py-4 sm:grid-cols-[1fr_2fr]">
              <dt>{m.area}</dt>
              <dd className="text-[24px] font-bold leading-[1.2]">{m.nombre}</dd>
            </div>
          ))}
        </dl>
      </section>

      {PERFILES.map((p, i) => (
        <article key={p.nombre} className="grid items-end lg:grid-cols-2">
          <div className={`relative aspect-4/5 max-h-[100svh] w-full ${i % 2 ? "lg:order-last" : ""}`}>
            <Image src={p.imagen} alt={p.nombre} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
          </div>
          <div className="px-[clamp(20px,3.5vw,50px)] py-12">
            <p className="font-bold">{p.cargo}</p>
            <h2 className="titular my-5">{p.nombre}</h2>
            <p className="parrafo">{p.texto}</p>
          </div>
        </article>
      ))}

      <section className="ancho seccion">
        <h2 className="titular">En los concejos</h2>
        <p className="parrafo mt-8">
          Santiago Horianski y Pablo Argañaraz en Posadas, Omar Gómez en Puerto Iguazú y Silvia Lutz en Colonia Wanda.
        </p>
      </section>
      <Sumate />
    </>
  );
}
