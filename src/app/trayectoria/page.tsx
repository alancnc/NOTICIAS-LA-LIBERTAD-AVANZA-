import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CabeceraPagina, Sumate } from "@/components/ui";

export const metadata: Metadata = {
  title: "Trayectoria",
  description:
    "Adrián Núñez: emprendedor, presidente de La Libertad Avanza Misiones y diputado provincial.",
  alternates: { canonical: "/trayectoria" },
};

/* PENDIENTE: la biografía personal (origen, formación, empresas) la tiene
   que aportar Adrián. Acá sólo va lo que figura en el Anuario 2026. */
const ROLES = [
  { cargo: "Presidente", donde: "La Libertad Avanza Misiones" },
  { cargo: "Diputado provincial", donde: "Cámara de Representantes de Misiones" },
  { cargo: "Director ejecutivo", donde: "Escuela de Dirigentes" },
];

export default function Trayectoria() {
  return (
    <>
      <CabeceraPagina titulo="Adrián Núñez">
        Emprendedor, diputado provincial y presidente de La Libertad Avanza en Misiones.
      </CabeceraPagina>

      <section className="ancho seccion grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative aspect-4/5 overflow-hidden rounded-[4px]">
          <Image src="/trabajo/retrato.webp" alt="Adrián Núñez habla frente a un micrófono" fill priority sizes="(max-width: 1024px) 100vw, 600px" className="object-cover object-top" />
        </div>
        <div>
          <dl className="border-t border-violeta">
            {ROLES.map((r) => (
              <div key={r.cargo} className="border-b border-filete py-6">
                <dt className="titulo-3">{r.cargo}</dt>
                <dd className="mt-1">{r.donde}</dd>
              </div>
            ))}
          </dl>
          <figure className="mt-12">
            <blockquote className="text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.45] tracking-[-0.01em] text-violeta">
              “Hay provincias como Misiones que se han encerrado, han generado un sistema político y uno económico que no favorecen el desarrollo del sector privado.”
            </blockquote>
            <figcaption className="nota mt-4">Adrián Núñez, 13 de noviembre de 2026</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-bruma">
        <div className="ancho seccion grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="titulo-2">Reconocido en Washington</h2>
            <p className="bajada mt-6">
              En noviembre recibió la medalla del embajador argentino en Estados Unidos por su recorrido como emprendedor.
            </p>
            <Link href="/trabajo/washington" className="boton mt-8">
              Cómo fue el viaje
            </Link>
          </div>
          <div className="relative aspect-3/2 overflow-hidden rounded-[4px]">
            <Image src="/trabajo/medalla.webp" alt="Medalla del embajador argentino en Estados Unidos" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover object-[50%_72%]" />
          </div>
        </div>
      </section>
      <Sumate />
    </>
  );
}
