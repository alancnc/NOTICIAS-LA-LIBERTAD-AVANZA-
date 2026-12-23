import Image from "next/image";
import Link from "next/link";
import { Aguila, Sierras } from "./Logo";

/** Encabezado violeta de las páginas interiores. */
export function CabeceraPagina({ titulo, children }: { titulo: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-violeta text-white">
      <Aguila className="-right-16 -top-10 h-[130%] w-auto max-w-none" />
      <Sierras className="text-uva" />
      <div className="ancho relative py-20 sm:py-28">
        <h1 className="titulo-1">{titulo}</h1>
        {children && <p className="bajada mt-6 text-white/85">{children}</p>}
      </div>
    </header>
  );
}

/** Invitación a sumarse, con foto. */
export function Sumate() {
  return (
    <section className="grid bg-violeta text-white lg:grid-cols-2">
      <div className="relative min-h-[320px] lg:order-last lg:min-h-[480px]">
        <Image src="/trabajo/militancia.webp" alt="Dirigentes y militantes de La Libertad Avanza Misiones" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-col items-start justify-center px-[clamp(20px,4vw,40px)] py-16 lg:pl-[max(40px,calc((100vw-1280px)/2+40px))] lg:pr-16">
        <h2 className="titulo-2 text-white">Sumate en tu municipio</h2>
        <p className="bajada mt-5 text-white/85">
          Escribinos y te contamos quién es el referente de tu zona y cómo podés ayudar.
        </p>
        <Link href="/contacto" className="boton-claro mt-8">
          Quiero sumarme
        </Link>
      </div>
    </section>
  );
}

export function Paginacion({
  paginaActual,
  totalPaginas,
  base,
}: {
  paginaActual: number;
  totalPaginas: number;
  base: string;
}) {
  if (totalPaginas <= 1) return null;
  const href = (p: number) => (p === 1 ? base : `${base}?pagina=${p}`);

  return (
    <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Paginación">
      {paginaActual > 1 && (
        <Link href={href(paginaActual - 1)} rel="prev" className="opcion">
          Anterior
        </Link>
      )}
      {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((p) => (
        <Link key={p} href={href(p)} aria-current={p === paginaActual ? "page" : undefined} className="opcion">
          {p}
        </Link>
      ))}
      {paginaActual < totalPaginas && (
        <Link href={href(paginaActual + 1)} rel="next" className="opcion">
          Siguiente
        </Link>
      )}
    </nav>
  );
}

export function EstadoVacio({ titulo, mensaje }: { titulo: string; mensaje: string }) {
  return (
    <div className="py-20">
      <h2 className="titulo-2">{titulo}</h2>
      <p className="bajada mt-3">{mensaje}</p>
      <Link href="/noticias" className="enlace mt-6 inline-block">
        Ver todas las novedades
      </Link>
    </div>
  );
}
