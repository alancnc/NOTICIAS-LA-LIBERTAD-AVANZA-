import type { Metadata } from "next";
import { FichaTrabajo } from "@/components/FichaTrabajo";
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
      <section className="ancho seccion grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" aria-label="Todos los temas">
        {obtenerTrabajos().map((t) => (
          <FichaTrabajo key={t.slug} trabajo={t} />
        ))}
      </section>
      <section className="bg-bruma">
        <div className="ancho seccion">
          <h2 className="titulo-2 mb-8">El año, mes a mes</h2>
          <MesAMes meses={MESES} />
        </div>
      </section>
      <Sumate />
    </>
  );
}
