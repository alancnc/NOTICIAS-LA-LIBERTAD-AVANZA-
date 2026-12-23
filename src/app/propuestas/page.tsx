import type { Metadata } from "next";
import Link from "next/link";
import { CabeceraPagina, Sumate } from "@/components/ui";
import { PROPUESTAS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Lo que sigue",
  description:
    "Los cinco temas que La Libertad Avanza Misiones va a seguir empujando: lemas, boleta única, auditoría, impuestos y seguridad.",
  alternates: { canonical: "/propuestas" },
};

export default function Propuestas() {
  return (
    <>
      <CabeceraPagina titulo="Lo que sigue">
        Cinco temas quedaron abiertos este año. Los vamos a cerrar.
      </CabeceraPagina>
      <div className="ancho">
        {PROPUESTAS.map((p) => (
          <section key={p.titulo} className="border-t-2 border-crema py-20">
            <h2 className="titular">{p.titulo}</h2>
            <div className="mt-8">
              <p className="parrafo font-bold">{p.resumen}</p>
              <p className="parrafo mt-4">{p.detalle}</p>
              {p.trabajo && (
                <Link href={`/trabajo/${p.trabajo}`} className="enlace mt-6 inline-block">
                  Lo que hicimos este año<span className="sr-only">: {p.titulo}</span>
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>
      <Sumate />
    </>
  );
}
