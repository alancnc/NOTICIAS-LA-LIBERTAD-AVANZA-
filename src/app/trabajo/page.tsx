import type { Metadata } from "next";
import { ListaTrabajos } from "@/components/ListaTrabajos";
import { MesAMes } from "@/components/MesAMes";
import { CabeceraPagina, Sumate } from "@/components/ui";
import { MESES } from "@/lib/anuario";
import { obtenerTrabajos } from "@/lib/trabajo";

export const metadata: Metadata = {
  title: "Trabajo 2026",
  description:
    "Los proyectos, las peleas y los resultados de La Libertad Avanza Misiones durante 2026, tema por tema.",
  alternates: { canonical: "/trabajo" },
};

export default function PaginaTrabajos() {
  return (
    <>
      <CabeceraPagina titulo="Trabajo 2026">
        Tema por tema: qué presentamos, qué pasó después y en qué quedó cada cosa.
      </CabeceraPagina>
      <section className="ancho" aria-label="Todos los temas">
        <ListaTrabajos trabajos={obtenerTrabajos()} />
      </section>
      <section className="seccion">
        <div className="ancho mb-8">
          <h2 className="parrafo font-bold">El año, mes a mes.</h2>
        </div>
        <MesAMes meses={MESES} />
      </section>
      <Sumate />
    </>
  );
}
