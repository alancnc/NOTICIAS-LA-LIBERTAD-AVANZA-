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
    <div className="ficha grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Elegí un departamento">
          {DEPARTAMENTOS.map((x) => (
            <button key={x.clave} type="button" className="chip" aria-pressed={x.clave === clave} onClick={() => setClave(x.clave)}>
              {x.nombre}
            </button>
          ))}
        </div>
        <div className="mt-8" aria-live="polite">
          <p className="titular-chico">{d.nombre}</p>
          {municipios.length ? (
            <>
              <p className="mt-1 text-acero">
                {total(clave)} {total(clave) === 1 ? "referente" : "referentes"} en {municipios.length}{" "}
                {municipios.length === 1 ? "municipio" : "municipios"}
              </p>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
                {municipios.map((m) => (
                  <li key={m.nombre} className="flex justify-between gap-4 border-b border-control py-2 text-[15px]">
                    <span>{m.nombre}</span>
                    <span className="font-semibold tabular-nums text-cifra">{m.referentes}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-1 text-acero">Todavía no tenemos referentes acá. ¿Querés ser el primero?</p>
          )}
        </div>
      </div>

      <svg viewBox="-4 -4 586 716" className="mx-auto max-h-[680px] w-full lg:order-last" role="img" aria-label={`Mapa de Misiones. Seleccionado: ${d.nombre}`}>
        {DEPARTAMENTOS.map((x) => (
          <path
            key={x.clave}
            d={x.d}
            onClick={() => setClave(x.clave)}
            className={`cursor-pointer stroke-black stroke-[2.5] transition-[fill] duration-200 ${
              x.clave === clave ? "fill-polar" : "fill-[#48484c] hover:fill-acero"
            }`}
          >
            <title>{x.nombre}</title>
          </path>
        ))}
      </svg>
    </div>
  );
}
