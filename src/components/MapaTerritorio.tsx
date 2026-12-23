"use client";

import { useState } from "react";
import { DEPARTAMENTOS } from "@/lib/misiones";
import { MUNICIPIOS } from "@/lib/territorio";

const total = (clave: string) =>
  MUNICIPIOS[clave].reduce((s, m) => s + m.referentes, 0);

/** Mapa de Misiones con los referentes por departamento y municipio. */
export function MapaTerritorio() {
  const [clave, setClave] = useState("capital");
  const d = DEPARTAMENTOS.find((x) => x.clave === clave)!;
  const municipios = MUNICIPIOS[clave].filter((m) => m.referentes > 0);

  return (
    <div className="sobre-violeta grid gap-12 lg:grid-cols-2">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Elegí un departamento">
          {DEPARTAMENTOS.map((x) => (
            <button key={x.clave} type="button" className="opcion" aria-pressed={x.clave === clave} onClick={() => setClave(x.clave)}>
              {x.nombre}
            </button>
          ))}
        </div>
        <div className="mt-8" aria-live="polite">
          <p className="titulo-2 text-white">{d.nombre}</p>
          {municipios.length ? (
            <>
              <p className="mt-2 text-white/80">
                {total(clave)} {total(clave) === 1 ? "referente" : "referentes"} en {municipios.length}{" "}
                {municipios.length === 1 ? "municipio" : "municipios"}
              </p>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {municipios.map((m) => (
                  <li key={m.nombre} className="flex justify-between gap-4 border-b border-uva py-2.5">
                    <span>{m.nombre}</span>
                    <span className="font-bold tabular-nums text-white">{m.referentes}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-2 text-white/80">Todavía no tenemos referentes acá. ¿Querés ser el primero?</p>
          )}
        </div>
      </div>

      <svg viewBox="-4 -4 586 716" className="mx-auto max-h-[640px] w-full lg:order-last" role="img" aria-label={`Mapa de Misiones. Seleccionado: ${d.nombre}`}>
        {DEPARTAMENTOS.map((x) => (
          <path
            key={x.clave}
            d={x.d}
            onClick={() => setClave(x.clave)}
            className={`cursor-pointer stroke-violeta stroke-3 transition-[fill] duration-200 ${
              x.clave === clave ? "fill-white" : "fill-uva hover:fill-malva"
            }`}
          >
            <title>{x.nombre}</title>
          </path>
        ))}
      </svg>
    </div>
  );
}
