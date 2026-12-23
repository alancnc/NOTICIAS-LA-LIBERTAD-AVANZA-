import Link from "next/link";

/** Encabezado de las páginas interiores. */
export function CabeceraPagina({
  titulo,
  children,
}: {
  titulo: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="ancho pb-12 pt-20 sm:pt-28">
      <h1 className="titular-hero max-w-5xl">{titulo}</h1>
      {children && <p className="mt-6 max-w-2xl text-[21px] leading-[1.38] text-polar/80">{children}</p>}
    </header>
  );
}

/** Cierre blanco con la invitación a sumarse. */
export function Sumate() {
  return (
    <section className="ancho pb-20">
      <div className="ficha-blanca text-center">
        <h2 className="titular">La libertad también se organiza en tu municipio.</h2>
        <p className="mx-auto mt-4 max-w-xl">
          Escribinos y te contamos quién es el referente de tu zona y cómo podés ayudar.
        </p>
        <Link href="/contacto" className="boton mt-6">
          Sumate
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
        <Link href={href(paginaActual - 1)} rel="prev" className="chip">
          Anterior
        </Link>
      )}
      {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((p) => (
        <Link key={p} href={href(p)} aria-current={p === paginaActual ? "page" : undefined} className="chip">
          {p}
        </Link>
      ))}
      {paginaActual < totalPaginas && (
        <Link href={href(paginaActual + 1)} rel="next" className="chip">
          Siguiente
        </Link>
      )}
    </nav>
  );
}

export function EstadoVacio({ titulo, mensaje }: { titulo: string; mensaje: string }) {
  return (
    <div className="ficha px-6 py-20 text-center">
      <h2 className="titular-chico">{titulo}</h2>
      <p className="mx-auto mt-3 max-w-md text-acero">{mensaje}</p>
      <Link href="/noticias" className="mas mt-6 inline-block">
        Ver todas las novedades
      </Link>
    </div>
  );
}
