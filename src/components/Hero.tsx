import Link from "next/link";
import { SITIO } from "@/lib/config";

/**
 * Video de fondo (placeholder técnico). Reemplazar por material propio
 * —una recorrida, un acto, imágenes de Misiones— apenas esté disponible:
 * es un cambio de una sola línea.
 */
const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4";

export function Hero() {
  return (
    <>
      {/* Fijo: queda detrás de toda la portada, no sólo del primer tramo */}
      <video
        className="fixed inset-0 -z-10 h-full w-full object-cover"
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />

      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pb-20 pt-16 text-center">
        <div className="inline-flex h-[38px] items-center gap-2 rounded-[10px] border border-[rgba(164,132,215,0.5)] bg-[rgba(85,80,110,0.4)] px-3 backdrop-blur-md">
          <span className="rounded-[6px] bg-acento px-2 py-0.5 font-cabin text-xs font-medium text-white">
            {SITIO.espacio}
          </span>
          <span className="font-cabin text-sm font-medium text-white">
            {SITIO.provincia}
          </span>
        </div>

        <h1 className="font-instrument mt-7 text-6xl leading-[1.05] text-white sm:text-7xl lg:text-[112px]">
          Adrián Núñez
        </h1>

        <p className="font-instrument mt-3 max-w-3xl text-2xl italic leading-snug text-lla-200 sm:text-3xl">
          Trabajo, ideas y presencia en cada rincón de Misiones
        </p>

        <p className="font-inter mt-6 max-w-[662px] text-lg font-normal text-white/70">
          Esta es mi página personal: acá vas a encontrar mi trayectoria, las
          propuestas que impulso para la provincia y toda la actividad que
          llevamos adelante junto a {SITIO.espacio} en {SITIO.provincia}.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/trayectoria"
            className="rounded-[10px] bg-acento px-7 py-3.5 font-cabin text-base font-medium text-white transition-colors hover:bg-[#8f52ff]"
          >
            Conocé mi trayectoria
          </Link>
          <Link
            href="/propuestas"
            className="rounded-[10px] bg-acento-oscuro px-7 py-3.5 font-cabin text-base font-medium text-[#f6f7f9] transition-colors hover:bg-[#382c58]"
          >
            Ver mis propuestas
          </Link>
        </div>
      </section>
    </>
  );
}
