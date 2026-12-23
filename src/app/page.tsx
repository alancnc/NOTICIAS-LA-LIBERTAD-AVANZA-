import Image from "next/image";
import Link from "next/link";
import { GraficoInformes } from "@/components/GraficoInformes";
import { ListaTrabajos } from "@/components/ListaTrabajos";
import { MapaTerritorio } from "@/components/MapaTerritorio";
import { MesAMes } from "@/components/MesAMes";
import { Resultados } from "@/components/Resultados";
import { Sumate } from "@/components/ui";
import { Video } from "@/components/Video";
import { CASOS, CIFRAS, MESES } from "@/lib/anuario";
import { SITIO } from "@/lib/config";
import { obtenerTrabajos } from "@/lib/trabajo";

/** Foto a sangre, sin marco ni esquinas redondeadas. */
function Lamina({ src, alt, posicion }: { src: string; alt: string; posicion?: string }) {
  return (
    <div className="relative aspect-4/3 max-h-[92svh] w-full sm:aspect-16/9">
      <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: posicion }} />
    </div>
  );
}

export default function Inicio() {
  return (
    <>
      {/* Tapa: el titular atrás, Adrián adelante */}
      <section className="relative flex min-h-[max(100svh,560px)] flex-col justify-between overflow-hidden lg:min-h-[max(100svh,720px)]">
        <h1 className="ancho pt-24 font-display text-[16.4vw] uppercase leading-[1.06] text-magenta sm:text-[min(10.6vw,153px)] lg:pt-[82px] lg:text-[min(10.6vw,153px,17svh)]">
          Marcamos <br className="sm:hidden" />
          el pulso <br />
          político <br className="sm:hidden" />
          de Misiones
        </h1>
        <Image
          src="/trabajo/adrian-recorte.webp"
          alt="Adrián Núñez, de perfil, habla en una entrevista"
          width={1095}
          height={951}
          priority
          sizes="(max-width: 1024px) 110vw, 900px"
          className="relative -mt-[7vw] ml-auto w-[104%] max-w-none sm:w-[80%] lg:absolute lg:bottom-0 lg:left-[17%] lg:m-0 lg:h-[61svh] lg:min-h-[420px] lg:w-auto"
        />
        <div className="ancho order-last bg-tiza py-8 lg:absolute lg:bottom-0 lg:right-0 lg:w-[24%] lg:min-w-[300px] lg:bg-transparent lg:pb-10 lg:pl-0">
          <p className="font-bold">{SITIO.nombre}</p>
          <p>{SITIO.rol}.</p>
          <Link href="/trabajo" className="boton mt-5">
            Ver el trabajo {SITIO.anio}
          </Link>
        </div>
      </section>

      {/* El año en números: un golpe por línea */}
      <section className="ancho seccion">
        <h2 className="parrafo mb-14 font-bold">Un año entero de trabajo, en seis números.</h2>
        <dl className="space-y-10 lg:space-y-4">
          {CIFRAS.map((c, i) => (
            <div
              key={c.etiqueta}
              className={`flex flex-col-reverse items-start lg:flex-row-reverse lg:items-end lg:justify-end lg:gap-8 ${["", "lg:pl-[22%]", "lg:pl-[8%]", "lg:pl-[30%]", "", "lg:pl-[42%]"][i]}`}
            >
              <dt className="max-w-[22ch] text-[20px] leading-[1.25] lg:pb-7">{c.etiqueta}</dt>
              <dd className={`gigante whitespace-nowrap ${i % 2 ? "text-algodon" : ""}`}>{c.valor}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-28">
          <GraficoInformes />
        </div>
      </section>

      <Lamina src="/trabajo/firmas-equipo.webp" alt="El equipo junta firmas contra la Ley de Lemas en Posadas" posicion="50% 62%" />
      <section className="ancho seccion grid gap-14 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <h2 className="gigante">
            Chau Ley <br />
            de Lemas
          </h2>
          <p className="parrafo mt-10">
            El Concejo de Posadas la derogó con nuestros votos. Un juzgado suspendió la ordenanza. Salimos a la calle a juntar firmas para que gane el que tiene más votos.
          </p>
          <Link href="/trabajo/ley-de-lemas" className="enlace mt-6 inline-block">
            La pelea completa
          </Link>
        </div>
        <Video src="/video/firmas-ley-de-lemas" titulo="Junta de firmas contra la suspensión de la ordenanza" className="aspect-9/16 w-full max-w-[360px] self-end" />
      </section>

      <section className="ancho seccion">
        <h2 className="gigante">
          Lo dijimos. <br />
          <span className="text-algodon">Pasó.</span>
        </h2>
        <Resultados casos={CASOS} />
      </section>

      <Lamina src="/trabajo/ruta.webp" alt="Adrián Núñez habla por teléfono al costado de una ruta" posicion="50% 33%" />
      <section className="ancho seccion">
        <h2 className="parrafo mb-14 font-bold">Todos los temas del año.</h2>
        <ListaTrabajos trabajos={obtenerTrabajos()} />
      </section>

      <section className="pb-[clamp(60px,9vw,140px)]">
        <div className="ancho mb-8">
          <h2 className="parrafo font-bold">El año, mes a mes.</h2>
        </div>
        <MesAMes meses={MESES} />
      </section>

      <section className="ancho seccion">
        <h2 className="gigante">
          Presentes en <br />
          74 municipios
        </h2>
        <p className="parrafo mb-16 mt-10">
          276 referentes y una red de 5.052 misioneros. Elegí tu departamento y mirá cuántos hay cerca tuyo.
        </p>
        <MapaTerritorio />
      </section>

      <Lamina src="/trabajo/militancia.webp" alt="Dirigentes y militantes de La Libertad Avanza Misiones" />
      <Sumate />
    </>
  );
}
