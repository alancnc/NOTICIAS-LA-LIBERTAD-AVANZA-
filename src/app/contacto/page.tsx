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
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative aspect-square w-full lg:order-last lg:aspect-auto">
          <Image src="/trabajo/gorras.webp" alt="Dos gorras de La Libertad Avanza Misiones" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="px-[clamp(20px,3.5vw,50px)] pb-16">
          {CANALES.map((c) => (
            <section key={c.titulo} className="border-t-2 border-crema py-12">
              <h2 className="titular-chico">{c.titulo}</h2>
              <p className="parrafo mt-3 wrap-anywhere">{c.texto}</p>
              <a href={c.href} className="boton mt-6" {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>
                {c.etiqueta}
              </a>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
