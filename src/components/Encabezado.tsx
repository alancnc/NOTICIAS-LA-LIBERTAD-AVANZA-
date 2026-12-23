"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAVEGACION, SITIO } from "@/lib/config";
import { Logo } from "./Logo";

const ENLACES = NAVEGACION.filter((e) => e.href !== "/" && e.href !== "/contacto");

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

  return (
    <header className="sticky top-0 z-50 border-b border-filete bg-white">
      <div className="ancho flex h-[76px] items-center justify-between gap-8">
        <Link href="/" className="flex items-center gap-4" aria-label={`${SITIO.nombre}, inicio`}>
          <Logo className="h-[46px] w-auto" />
          <span className="border-l border-filete pl-4 text-[15px] font-bold leading-[1.2] text-tinta">
            Adrián
            <br />
            Núñez
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
          {ENLACES.map((e) => {
            const activa = ruta.startsWith(e.href);
            return (
              <Link
                key={e.href}
                href={e.href}
                aria-current={activa ? "page" : undefined}
                className={`flex h-[76px] items-center border-b-2 pt-0.5 transition-colors hover:text-violeta ${activa ? "border-violeta text-violeta" : "border-transparent text-tinta"}`}
              >
                {e.etiqueta}
              </Link>
            );
          })}
          <Link href="/contacto" className="boton px-5 py-2.5">
            Sumate
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-expanded={abierto}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          className="-mr-2.5 grid size-11 cursor-pointer place-items-center text-violeta lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={abierto ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>
      </div>

      {abierto && (
        <nav aria-label="Menú" className="fixed inset-x-0 bottom-0 top-[77px] overflow-y-auto bg-white px-5 pb-10 pt-3 lg:hidden">
          {NAVEGACION.map((e) => (
            <Link key={e.href} href={e.href} onClick={() => setAbierto(false)} className="titulo-3 block border-b border-filete py-4">
              {e.etiqueta}
            </Link>
          ))}
          <Link href="/contacto" onClick={() => setAbierto(false)} className="boton mt-8 block text-center">
            Sumate
          </Link>
        </nav>
      )}
    </header>
  );
}
