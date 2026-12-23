"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAVEGACION, SITIO } from "@/lib/config";
import { AguilaLLA } from "./Logo";

/** Barra global de 44px. En la portada no queda fija: ese lugar lo toma la barra local. */
export function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);

  useEffect(() => setAbierto(false), [ruta]);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", cerrar);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", cerrar);
    };
  }, [abierto]);

  const activa = (href: string) => (href === "/" ? ruta === "/" : ruta.startsWith(href));

  return (
    <header className={`z-50 bg-carbon ${ruta === "/" && !abierto ? "relative" : "sticky top-0"}`}>
      <div className="ancho flex h-11 items-center justify-between gap-6 text-[12px] leading-none tracking-[-0.12px]">
        <Link href="/" className="flex h-11 items-center gap-2 text-white/80 hover:text-white">
          <AguilaLLA className="h-[18px] w-auto" />
          <span>{SITIO.nombre}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {NAVEGACION.slice(1).map((e) => (
            <Link
              key={e.href}
              href={e.href}
              aria-current={activa(e.href) ? "page" : undefined}
              className={`flex h-11 items-center transition-colors hover:text-white ${activa(e.href) ? "text-white" : "text-white/80"}`}
            >
              {e.etiqueta}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-expanded={abierto}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="-mr-3 grid size-11 place-items-center text-glifo md:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" aria-hidden="true">
            <path d={abierto ? "M3.5 3.5l11 11M14.5 3.5l-11 11" : "M2 6h14M2 12h14"} />
          </svg>
        </button>
      </div>

      {abierto && (
        <nav className="fixed inset-x-0 bottom-0 top-11 overflow-y-auto bg-carbon px-5 pt-6 md:hidden" aria-label="Menú">
          {NAVEGACION.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              onClick={() => setAbierto(false)}
              className="titular-chico block py-3"
            >
              {e.etiqueta}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
