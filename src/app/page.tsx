import Image from "next/image";
import Link from "next/link";
import { FichaTrabajo } from "@/components/FichaTrabajo";
import { GraficoInformes } from "@/components/GraficoInformes";
import { Aguila, Sierras } from "@/components/Logo";
import { MapaPresencia } from "@/components/MapaPresencia";
import { MesAMes } from "@/components/MesAMes";
import { Resultados } from "@/components/Resultados";
import { Sumate } from "@/components/ui";
import { Video } from "@/components/Video";
import { CASOS, CIFRAS, MESES } from "@/lib/anuario";
import { SITIO } from "@/lib/config";
import { obtenerTrabajos } from "@/lib/trabajo";

export default function Inicio() {
  const trabajos = obtenerTrabajos();

  return (
    <>
      <section className="grid bg-violeta text-white lg:min-h-[540px] xl:min-h-[min(calc(100svh-77px),700px)] lg:grid-cols-2">
        <div className="relative flex flex-col items-start justify-center overflow-hidden px-[clamp(20px,4vw,40px)] pb-24 pt-14 lg:py-20 lg:pl-[max(40px,calc((100vw-1280px)/2+40px))] lg:pr-14">
          <Aguila className="-bottom-16 -right-24 h-[105%] w-auto max-w-none" />
          <Sierras className="text-uva" />
          <h1 className="titulo-1 relative">Marcamos el pulso político de Misiones</h1>
          <p className="bajada relative mt-7 text-white/85">
            {SITIO.nombre}, diputado provincial y presidente de La Libertad Avanza Misiones. Este es el trabajo de {SITIO.anio}.
          </p>
          <div className="relative mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/trabajo" className="boton-claro">
              Ver el trabajo {SITIO.anio}
            </Link>
            <Link href="/trayectoria" className="font-semibold underline decoration-malva underline-offset-[6px] hover:decoration-white">
              Conocé a Adrián
            </Link>
          </div>
        </div>
        <div className="relative order-first aspect-5/4 lg:order-last lg:aspect-auto">
          <Image
            src="/trabajo/adrian-banca.webp"
            alt="Adrián Núñez en su banca de la Cámara de Representantes, con el cartel No a la Ley de Lemas"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[62%_30%] xl:object-[88%_30%]"
          />
        </div>
      </section>

      <section className="ancho seccion">
        <h2 className="titulo-2 max-w-[17em]">Cuatro bancas sobre cuarenta. Un año entero de trabajo.</h2>
        <dl className="mt-12 grid grid-cols-2 border-t border-violeta lg:grid-cols-3">
          {CIFRAS.map((c) => (
            <div key={c.etiqueta} className="flex flex-col-reverse justify-end border-b border-filete py-8 pr-5 even:border-l even:pl-5 sm:even:pl-8 lg:border-l lg:pl-8 lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0">
              <dt className="mt-3 max-w-[20em] text-[15px] leading-[1.5] sm:text-[16px]">{c.etiqueta}</dt>
              <dd className="cifra">{c.valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-bruma">
        <div className="ancho seccion grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-20">
          <div>
            <h2 className="titulo-2">Chau Ley de Lemas</h2>
            <p className="bajada mt-6">
              El Concejo de Posadas la derogó con nuestros votos y un juzgado suspendió la ordenanza. Estamos en la calle juntando firmas para que gane el que tiene más votos.
            </p>
            <Link href="/trabajo/ley-de-lemas" className="boton mt-8">
              Conocé el proyecto
            </Link>
            <div className="relative mt-12 aspect-16/9 overflow-hidden rounded-[4px]">
              <Image src="/trabajo/firmas-equipo.webp" alt="El equipo junta firmas contra la Ley de Lemas en Posadas" fill sizes="(max-width: 1024px) 100vw, 780px" className="object-cover object-[50%_62%]" />
            </div>
          </div>
          <Video src="/video/firmas-ley-de-lemas" titulo="Junta de firmas contra la suspensión de la ordenanza" className="aspect-9/16 w-full max-w-[340px] self-end object-cover" />
        </div>
      </section>

      <section className="ancho seccion">
        <h2 className="titulo-2 mb-12">Lo dijimos. Pasó.</h2>
        <Resultados casos={CASOS} />
      </section>

      <section className="ancho pb-[clamp(64px,8vw,112px)]">
        <div className="grid gap-12 border-t border-filete pt-[clamp(64px,8vw,112px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <h2 className="titulo-2">Cuatro de cada diez pedidos de informes son nuestros</h2>
            <p className="bajada mt-6">
              Preguntar por escrito, con expediente y con firma, es la forma de controlar en qué se gasta la plata de los misioneros.
            </p>
            <Link href="/trabajo/gestion-legislativa" className="enlace mt-6 inline-block">
              La gestión en números
            </Link>
          </div>
          <GraficoInformes />
        </div>
      </section>

      <section className="bg-bruma">
        <div className="ancho seccion">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 className="titulo-2">Los temas del año</h2>
            <Link href="/trabajo" className="enlace">
              Ver los {trabajos.length} temas
            </Link>
          </div>
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {trabajos.slice(1, 7).map((t) => (
              <FichaTrabajo key={t.slug} trabajo={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="ancho seccion">
        <h2 className="titulo-2 mb-8">El año, mes a mes</h2>
        <MesAMes meses={MESES} />
      </section>

      <section className="bg-violeta text-white">
        <div className="ancho seccion">
          <MapaPresencia>
            <p className="bajada mt-6 text-white/85">
              La Libertad Avanza está en los 17 departamentos de Misiones, de Puerto Iguazú a Apóstoles. También cerca tuyo.
            </p>
            <Link href="/contacto" className="boton-claro mt-8">
              Sumate en tu municipio
            </Link>
          </MapaPresencia>
        </div>
      </section>

      <section className="ancho seccion grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="titulo-2">Los yerbateros, en la mesa de Washington</h2>
          <p className="bajada mt-6">
            Adrián viajó a buscar financiamiento internacional para los pequeños productores de la provincia.
          </p>
          <Link href="/trabajo/washington" className="boton mt-8">
            Cómo fue el viaje
          </Link>
        </div>
        <div className="relative aspect-3/2 overflow-hidden rounded-[4px]">
          <Image src="/trabajo/departamento-de-estado.webp" alt="Adrián Núñez en el Departamento de Estado de los Estados Unidos" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover object-[50%_55%]" />
        </div>
      </section>

      <Sumate />
    </>
  );
}
