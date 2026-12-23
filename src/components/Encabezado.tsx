"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAVEGACION, SITIO } from "@/lib/config";
import { AguilaLLA } from "./Logo";

/** Dos círculos fijos en las esquinas: menú a la izquierda, marca a la derecha. */
export function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => setAbierto(false), [ruta]);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", cerrar);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", cerrar);
    };
  }, [abierto]);

  const activa = (href: string) => (href === "/" ? ruta === "/" : ruta.startsWith(href));

  return (
    <header>
      <button
        ref={boton}
        type="button"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        className="circulo fixed left-[clamp(20px,3.5vw,50px)] top-5 z-50 cursor-pointer"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d={abierto ? "M4 4l14 14M18 4 4 18" : "M2 5h18M2 11h18M2 17h18"} />
        </svg>
      </button>

      {abierto && (
        <nav aria-label="Principal" className="fixed inset-0 z-40 overflow-y-auto bg-tiza">
          <ul className="ancho flex min-h-full flex-col justify-end pb-10 pt-24">
            {NAVEGACION.map((e) => (
              <li key={e.href}>
                <Link
                  href={e.href}
                  onClick={() => setAbierto(false)}
                  aria-current={activa(e.href) ? "page" : undefined}
                  className={`titular block w-fit text-[clamp(44px,min(12vw,11.5svh),120px)] transition-colors hover:text-bosque ${activa(e.href) ? "text-bosque" : ""}`}
                >
                  {e.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <Link
        href="/"
        aria-label={`${SITIO.nombre}, ir al inicio`}
        className="circulo fixed right-[clamp(20px,3.5vw,50px)] top-5 z-50"
      >
        <AguilaLLA className="h-[25px] w-auto" />
      </Link>
    </header>
  );
}
