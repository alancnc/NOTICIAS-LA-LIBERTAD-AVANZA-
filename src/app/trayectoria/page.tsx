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

      <div className="ancho grid gap-5 lg:grid-cols-2">
        <div className="ficha aspect-4/5">
          <Image src="/trabajo/retrato.webp" alt="Adrián Núñez habla frente a un micrófono" fill priority sizes="(max-width: 1024px) 100vw, 580px" className="object-cover object-top" />
        </div>
        <div className="flex flex-col gap-5">
          <dl className="ficha p-6 sm:p-10">
            {ROLES.map((r) => (
              <div key={r.cargo} className="border-b border-control py-5 first:pt-0 last:border-0 last:pb-0">
                <dt className="titular-chico">{r.cargo}</dt>
                <dd className="mt-1 text-acero">{r.donde}</dd>
              </div>
            ))}
          </dl>
          <div className="ficha min-h-[340px] flex-1">
            <Image src="/trabajo/en-movimiento.webp" alt="Adrián Núñez camina mirando el teléfono" fill sizes="(max-width: 1024px) 100vw, 580px" className="object-cover object-[50%_20%]" />
          </div>
        </div>
      </div>

      <section className="ancho seccion">
        <figure className="max-w-4xl">
          <blockquote className="titular">
            “Hay provincias como Misiones que se han encerrado, han generado un sistema político y uno económico que no favorecen el desarrollo del sector privado.”
          </blockquote>
          <figcaption className="mt-6 text-acero">Adrián Núñez, 13 de noviembre de 2026</figcaption>
        </figure>
      </section>

      <section className="ancho grid gap-5 pb-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col justify-center py-6 lg:pr-10">
          <h2 className="titular">Reconocido en Washington</h2>
          <p className="mt-5 text-polar/80">
            En noviembre recibió la medalla del embajador argentino en Estados Unidos por su recorrido como emprendedor.
          </p>
          <Link href="/trabajo/washington" className="mas mt-5 self-start">
            Cómo fue el viaje
          </Link>
        </div>
        <div className="ficha aspect-4/3">
          <Image src="/trabajo/medalla.webp" alt="Medalla del embajador argentino en Estados Unidos" fill sizes="(max-width: 1024px) 100vw, 680px" className="object-cover object-[50%_72%]" />
        </div>
      </section>
      <Sumate />
    </>
  );
}
