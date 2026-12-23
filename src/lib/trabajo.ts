import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { markdownAHtml } from "./noticias";

const DIRECTORIO = path.join(process.cwd(), "content", "trabajo");

export interface Cifra {
  valor: string;
  etiqueta: string;
}

export interface Foto {
  src: string;
  alt: string;
}

/** Un capítulo del trabajo del año. Cada uno es un .md en content/trabajo. */
export interface Trabajo {
  slug: string;
  orden: number;
  titulo: string;
  resumen: string;
  tema: string;
  /** En qué quedó el tema hoy: "Sin tratamiento", "En línea"… */
  estado?: string;
  imagen: string;
  imagenAlt: string;
  /** object-position de la foto cuando se recorta. */
  posicion?: string;
  cita?: string;
  citaFecha?: string;
  /** Ruta sin extensión: se esperan .mp4 y .jpg con ese nombre. */
  video?: string;
  videoTitulo?: string;
  /** El video es apaisado: abre la página en lugar de la foto. */
  videoHorizontal?: boolean;
  enlace?: string;
  enlaceTexto?: string;
  grafico?: "informes";
  cifras: Cifra[];
  galeria: Foto[];
  contenidoMd: string;
}

export function obtenerTrabajos(): Trabajo[] {
  return fs
    .readdirSync(DIRECTORIO)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(DIRECTORIO, f), "utf8"),
      );
      return {
        cifras: [],
        galeria: [],
        ...data,
        slug: f.replace(/\.md$/, ""),
        contenidoMd: content,
      } as unknown as Trabajo;
    })
    .sort((a, b) => a.orden - b.orden);
}

export async function obtenerTrabajo(slug: string) {
  const trabajo = obtenerTrabajos().find((t) => t.slug === slug);
  if (!trabajo) return null;
  return { ...trabajo, contenidoHtml: await markdownAHtml(trabajo.contenidoMd) };
}
