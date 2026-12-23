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

      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-4/5 max-h-[100svh] w-full">
          <Image src="/trabajo/retrato.webp" alt="Adrián Núñez habla frente a un micrófono" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-top" />
        </div>
        <dl className="flex flex-col justify-end gap-10 px-[clamp(20px,3.5vw,50px)] py-14 lg:pb-0">
          {ROLES.map((r) => (
            <div key={r.cargo} className="flex flex-col-reverse">
              <dt className="titular-chico lg:text-[min(6vw,86px)]">{r.cargo}</dt>
              <dd className="mb-1">{r.donde}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="ancho seccion">
        <blockquote className="titular lg:text-[94px]">
          “Hay provincias como Misiones que se han encerrado…”
        </blockquote>
        <figcaption className="parrafo mt-8">
          “…han generado un sistema político y uno económico que no favorecen el desarrollo del sector privado.” Adrián Núñez, 13 de noviembre de 2026.
        </figcaption>
      </figure>

      <section className="grid items-end lg:grid-cols-2">
        <div className="relative aspect-square max-h-[100svh] w-full lg:order-last">
          <Image src="/trabajo/medalla.webp" alt="Medalla del embajador argentino en Estados Unidos" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[50%_72%]" />
        </div>
        <div className="px-[clamp(20px,3.5vw,50px)] py-14 lg:pb-0">
          <h2 className="titular lg:text-[min(8vw,116px)]">Reconocido en Washington</h2>
          <p className="parrafo mt-8">
            En noviembre recibió la medalla del embajador argentino en Estados Unidos por su recorrido como emprendedor.
          </p>
          <Link href="/trabajo/washington" className="enlace mt-6 inline-block">
            Cómo fue el viaje
          </Link>
        </div>
      </section>
      <Sumate />
    </>
  );
}
