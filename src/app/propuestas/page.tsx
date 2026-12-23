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
      <div className="ancho pb-24">
        {PROPUESTAS.map((p) => (
          <section key={p.titulo} className="grid gap-4 border-t border-control py-12 lg:grid-cols-2 lg:gap-16">
            <h2 className="titular">{p.titulo}</h2>
            <div>
              <p className="text-[21px] font-semibold leading-[1.38]">{p.resumen}</p>
              <p className="mt-4 text-polar/80">{p.detalle}</p>
              {p.trabajo && (
                <Link href={`/trabajo/${p.trabajo}`} className="mas mt-5 inline-block">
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
