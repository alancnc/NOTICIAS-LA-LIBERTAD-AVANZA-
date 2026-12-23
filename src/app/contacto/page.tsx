import type { Metadata } from "next";
import Image from "next/image";
import { CabeceraPagina } from "@/components/ui";
import { SITIO } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Canales de contacto de Adrián Núñez para vecinos, prensa y quienes quieran sumarse al espacio en Misiones.",
  alternates: { canonical: "/contacto" },
};

const CANALES = [
  {
    titulo: "Sumate",
    texto: "Entrá al grupo de WhatsApp y enterate de las actividades en tu municipio.",
    href: SITIO.redes.grupoWhatsapp,
    etiqueta: "Unirme al grupo",
  },
  {
    titulo: "Contame tu caso",
    texto: "Un reclamo de tu barrio, una propuesta o información que tengamos que ver.",
    href: SITIO.redes.whatsapp,
    etiqueta: "Escribir por WhatsApp",
  },
  {
    titulo: "Prensa",
    texto: `Entrevistas y material para medios: ${SITIO.email}`,
    href: `mailto:${SITIO.email}`,
    etiqueta: "Enviar un correo",
  },
];

export default function Contacto() {
  return (
    <>
      <CabeceraPagina titulo="Hablemos">
        Elegí el canal que te quede más cómodo. También podés llamar al {SITIO.telefono}.
      </CabeceraPagina>
      <div className="ancho seccion grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div className="border-t border-violeta">
          {CANALES.map((c) => (
            <section key={c.titulo} className="flex flex-col items-start gap-5 border-b border-filete py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
              <div className="min-w-0">
                <h2 className="titulo-3">{c.titulo}</h2>
                <p className="mt-2 max-w-[34em] wrap-anywhere">{c.texto}</p>
              </div>
              <a href={c.href} className="boton flex-none" {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                {c.etiqueta}
              </a>
            </section>
          ))}
        </div>
        <div className="relative aspect-4/5 overflow-hidden rounded-[4px]">
          <Image src="/trabajo/gorras.webp" alt="Dos gorras de La Libertad Avanza Misiones" fill sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
        </div>
      </div>
    </>
  );
}
