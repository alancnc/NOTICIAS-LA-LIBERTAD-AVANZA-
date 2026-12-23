import Image from "next/image";
import Link from "next/link";
import { BarraLocal } from "@/components/BarraLocal";
import { Carril } from "@/components/Carril";
import { FichaTrabajo } from "@/components/FichaTrabajo";
import { GraficoInformes } from "@/components/GraficoInformes";
import { MapaTerritorio } from "@/components/MapaTerritorio";
import { MesAMes } from "@/components/MesAMes";
import { Resultados } from "@/components/Resultados";
import { Video } from "@/components/Video";
import { CASOS, CIFRAS, MESES } from "@/lib/anuario";
import { SITIO } from "@/lib/config";
import { obtenerTrabajos } from "@/lib/trabajo";

export default function Inicio() {
  const trabajos = obtenerTrabajos();

  return (
    <>
      <BarraLocal titulo={`Trabajo ${SITIO.anio}`} />

      {/* Apertura: mira hacia el titular */}
      <section className="overflow-hidden bg-black">
        <div className="ancho grid min-h-[min(calc(100svh-96px),860px)] items-end gap-x-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Image
            src="/trabajo/hero.webp"
            alt="Adrián Núñez, de perfil, habla en una entrevista"
            width={1095}
            height={951}
            priority
            sizes="(max-width: 1024px) 130vw, 860px"
            className="order-last mx-auto mt-4 w-[118%] max-w-none justify-self-center sm:w-full lg:order-first lg:mt-0 lg:w-[130%] lg:justify-self-end"
          />
          <div className="relative self-center pt-12 text-center lg:py-20 lg:text-left">
            <h1 className="titular-hero lg:text-[clamp(56px,6vw,88px)]">
              Marcamos el pulso político de Misiones
            </h1>
            <p className="mx-auto mt-6 max-w-md text-[17px] font-semibold leading-[1.35] lg:mx-0">
              {SITIO.nombre}. {SITIO.rol}.
            </p>
            <Link href="/trabajo" className="boton mt-5">
              Ver el trabajo {SITIO.anio}
            </Link>
          </div>
        </div>
      </section>

      <section id="destacado" className="seccion">
        <h2 className="titular ancho mb-10">Lo más importante del año</h2>
        <Carril etiqueta="Temas destacados">
          {trabajos.map((t) => (
            <FichaTrabajo key={t.slug} trabajo={t} className="w-[min(82vw,380px)]" />
          ))}
        </Carril>
      </section>

      <section id="cifras" className="bg-black">
        <div className="ancho seccion">
          <h2 className="titular max-w-3xl">Cuatro bancas. Un año entero de trabajo.</h2>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-3">
            {CIFRAS.map((c) => (
              <div key={c.etiqueta} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 max-w-[270px] text-polar/80">{c.etiqueta}</dt>
                <dd className="cifra whitespace-nowrap">{c.valor}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-24">
            <GraficoInformes />
          </div>
        </div>
      </section>

      <section id="lemas" className="ancho seccion">
        <div className="max-w-3xl">
          <h2 className="titular">Chau Ley de Lemas</h2>
          <p className="mt-6 text-[21px] leading-[1.38] text-polar/80">
            El Concejo de Posadas la derogó con nuestros votos. Un juzgado suspendió la ordenanza. Salimos a la calle a juntar firmas para que gane el que tiene más votos.
          </p>
          <Link href="/trabajo/ley-de-lemas" className="mas mt-6 inline-block">
            La pelea completa, mes por mes
          </Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <div className="ficha col-span-2 aspect-4/3 sm:aspect-16/10">
              <Image src="/trabajo/firmas-equipo.webp" alt="El equipo junta firmas contra la Ley de Lemas en Posadas" fill sizes="(max-width: 1024px) 100vw, 730px" className="object-cover object-[50%_60%]" />
            </div>
            <div className="ficha aspect-square">
              <Image src="/trabajo/firmas-adrian.webp" alt="Adrián Núñez en la mesa de firmas" fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover object-[50%_30%]" />
            </div>
            <div className="ficha aspect-square">
              <Image src="/trabajo/firmas-vecina.webp" alt="Una vecina firma para derogar la Ley de Lemas" fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover object-[50%_30%]" />
            </div>
          </div>
          <Video src="/video/firmas-ley-de-lemas" titulo="Junta de firmas contra la suspensión de la ordenanza" className="h-full w-full object-cover" />
        </div>
      </section>

      <section id="resultados" className="ancho pb-[clamp(80px,11vw,144px)]">
        <h2 className="titular mb-10">Lo dijimos. Pasó.</h2>
        <Resultados casos={CASOS} />
      </section>

      <section id="meses" className="ancho pb-[clamp(80px,11vw,144px)]">
        <h2 className="titular mb-10">El año, mes a mes</h2>
        <MesAMes meses={MESES} />
      </section>

      <section id="territorio" className="bg-black">
        <Image src="/render/misiones.webp" alt="" width={2400} height={1076} sizes="100vw" className="mx-auto h-auto w-full max-w-[1600px]" />
        <div className="ancho pb-[clamp(80px,11vw,144px)]">
          <h2 className="titular max-w-3xl">Presentes en 74 municipios.</h2>
          <p className="mt-6 max-w-2xl text-[21px] leading-[1.38] text-polar/80">
            276 referentes y una red de 5.052 misioneros. Elegí tu departamento y mirá cuántos hay cerca tuyo.
          </p>
          <div className="mt-12 rounded-ficha bg-carbon [&>.ficha]:bg-transparent">
            <MapaTerritorio />
          </div>
        </div>
      </section>

      <section className="ancho seccion">
        <h2 className="titular mb-10">Fuera de la provincia, por Misiones</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          {[
            { href: "/trabajo/washington", img: "/trabajo/bid-encuentro.webp", alt: "Adrián Núñez en un encuentro en Washington", t: "Washington", p: "Agenda para conseguir financiamiento para los pequeños productores yerbateros." },
            { href: "/trabajo/congreso-corrientes", img: "/trabajo/corrientes-equipo.webp", alt: "Adrián Núñez y el equipo en el Congreso de Economía Regional", t: "Corrientes", p: "Congreso de Economía Regional de la Fundación Club de la Libertad." },
          ].map((x) => (
            <article key={x.href} className="ficha group">
              <div className="relative aspect-16/10 overflow-hidden">
                <Image src={x.img} alt={x.alt} fill sizes="(max-width: 1024px) 100vw, 580px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="titular-chico">
                  <Link href={x.href} className="after:absolute after:inset-0">{x.t}</Link>
                </h3>
                <p className="mt-2 text-polar/80">{x.p}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fichas claras del cierre */}
      <section className="ancho grid gap-5 pb-24 lg:grid-cols-2">
        <div className="ficha-blanca flex flex-col items-start lg:row-span-2">
          <h2 className="titular">El presupuesto, a un clic.</h2>
          <p className="mt-4 max-w-md">
            Pedimos que se publique en qué se gasta la plata de los misioneros. Mientras llegaba la respuesta, lo publicamos nosotros.
          </p>
          <a href="https://lalibertadavanzamisiones.com.ar/gastopublico" target="_blank" rel="noopener noreferrer" className="boton mt-6">
            Revisá cada peso
          </a>
          <Image src="/trabajo/presupuesto-sitio.webp" alt="El sitio que muestra el presupuesto de Misiones" width={1600} height={1000} sizes="(max-width: 1024px) 100vw, 500px" className="mt-10 h-auto w-full rounded-[10px]" />
        </div>
        <div className="ficha-blanca flex flex-col items-start">
          <h2 className="titular-chico">Escuela de Dirigentes</h2>
          <p className="mt-3">Más de dos mil inscriptos y el cupo agotado en menos de tres días.</p>
          <Link href="/trabajo/escuela-de-dirigentes" className="mas mt-4">Conocé la Escuela</Link>
        </div>
        <div className="ficha-blanca flex flex-col items-start">
          <h2 className="titular-chico">Sumate en tu municipio</h2>
          <p className="mt-3">Escribinos y te contamos quién es el referente de tu zona.</p>
          <Link href="/contacto" className="boton mt-5">Sumate</Link>
        </div>
      </section>
    </>
  );
}
