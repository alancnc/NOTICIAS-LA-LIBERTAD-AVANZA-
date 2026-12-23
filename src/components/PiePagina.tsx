import Link from "next/link";
import { NAVEGACION, SITIO } from "@/lib/config";

const REDES = [
  { nombre: "Instagram", href: SITIO.redes.instagram, d: "M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c0 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2 0-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c0-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1Zm0 3.9a5.9 5.9 0 1 0 0 11.8 5.9 5.9 0 0 0 0-11.8Zm0 9.7a3.8 3.8 0 1 1 0-7.6 3.8 3.8 0 0 1 0 7.6Zm7.5-9.9a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Z" },
  { nombre: "Facebook", href: SITIO.redes.facebook, d: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 22 12Z" },
  { nombre: "WhatsApp", href: SITIO.redes.whatsapp, d: "M17.5 14.4c-.3-.1-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C10 9 9.5 7.7 9.3 7.2c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.1l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Z" },
];

/** Banda clara del cierre: el único bloque Polar White a todo el ancho. */
export function PiePagina() {
  return (
    <footer className="bg-polar text-[12px] leading-[1.5] tracking-[-0.12px] text-[#6e6e73]">
      <div className="ancho py-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[17px] font-semibold text-grafito">{SITIO.nombre}</p>
            <p className="mt-1">{SITIO.rol}</p>
          </div>
          <nav aria-label="Pie de página">
            <h2 className="font-semibold text-grafito">El sitio</h2>
            <ul className="mt-2">
              {NAVEGACION.slice(1).map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="inline-block py-1 hover:text-grafito hover:underline">
                    {e.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold text-grafito">Contacto</h2>
            <ul className="mt-2">
              <li><a className="inline-block py-1 hover:underline" href={`mailto:${SITIO.email}`}>{SITIO.email}</a></li>
              <li><a className="inline-block py-1 hover:underline" href={SITIO.redes.whatsapp}>{SITIO.telefono}</a></li>
              <li><a className="inline-block py-1 hover:underline" href={SITIO.redes.grupoWhatsapp}>Grupo de WhatsApp</a></li>
              <li><a className="inline-block py-1 hover:underline" href="/rss.xml">RSS</a></li>
            </ul>
          </div>
          <div className="-ml-3 flex lg:justify-end">
            {REDES.map((red) => (
              <a key={red.nombre} href={red.href} target="_blank" rel="noopener noreferrer" aria-label={red.nombre} className="grid size-11 place-items-center text-grafito hover:text-enlace">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={red.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
        <p className="mt-10 border-t border-[#d2d2d7] pt-5">
          © {new Date().getFullYear()} {SITIO.nombre}. {SITIO.provincia}, Argentina.
        </p>
      </div>
    </footer>
  );
}
