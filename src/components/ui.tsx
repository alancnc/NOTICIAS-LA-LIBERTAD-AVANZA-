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
    <header className="ancho flex min-h-[78svh] flex-col justify-end pb-20 pt-32">
      {children && <p className="parrafo mb-8">{children}</p>}
      <h1 className="gigante">{titulo}</h1>
    </header>
  );
}

/** Cierre con la invitación a sumarse: el titular entero es el enlace. */
export function Sumate() {
  return (
    <section className="ancho seccion">
      <p className="parrafo mb-8">
        Escribinos y te contamos quién es el referente de tu zona y cómo podés ayudar.
      </p>
      <Link href="/contacto" className="gigante block w-fit transition-colors hover:text-bosque">
        Sumate
      </Link>
      <p className="gigante eco" aria-hidden="true">
        Sumate
      </p>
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
        <Link href={href(paginaActual - 1)} rel="prev" className="pastilla">
          Anterior
        </Link>
      )}
      {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((p) => (
        <Link key={p} href={href(p)} aria-current={p === paginaActual ? "page" : undefined} className="pastilla">
          {p}
        </Link>
      ))}
      {paginaActual < totalPaginas && (
        <Link href={href(paginaActual + 1)} rel="next" className="pastilla">
          Siguiente
        </Link>
      )}
    </nav>
  );
}

export function EstadoVacio({ titulo, mensaje }: { titulo: string; mensaje: string }) {
  return (
    <div className="py-20">
      <h2 className="titular-chico">{titulo}</h2>
      <p className="parrafo mt-3">{mensaje}</p>
      <Link href="/noticias" className="enlace mt-6 inline-block">
        Ver todas las novedades
      </Link>
    </div>
  );
}
