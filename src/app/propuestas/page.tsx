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
      <div className="ancho py-10">
        {PROPUESTAS.map((p) => (
          <section key={p.titulo} className="grid gap-x-16 gap-y-5 border-b border-filete py-12 last:border-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <h2 className="titulo-2">{p.titulo}</h2>
            <div>
              <p className="bajada font-semibold text-tinta">{p.resumen}</p>
              <p className="mt-4 max-w-[62ch]">{p.detalle}</p>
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
