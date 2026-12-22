/**
 * Configuración central del sitio personal de Adrián Núñez.
 * Editar acá los datos personales, redes y contacto.
 */

export const SITIO = {
  nombre: "Adrián Núñez",
  nombreCorto: "Adrián Núñez",
  // PENDIENTE: confirmar el cargo o rol con el que quiere presentarse
  // (por ejemplo: "Presidente de La Libertad Avanza Misiones", "Concejal",
  // "Precandidato a diputado provincial"). Se muestra bajo su nombre.
  rol: "La Libertad Avanza Misiones",
  espacio: "La Libertad Avanza",
  provincia: "Misiones",
  titulo: "Adrián Núñez | La Libertad Avanza Misiones",
  descripcion:
    "Sitio personal de Adrián Núñez. Trayectoria, propuestas y actividad en la provincia de Misiones junto a La Libertad Avanza.",
  // Cambiar por el dominio propio una vez configurado en Vercel.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adriannunez.vercel.app",
  idioma: "es-AR",
  locale: "es_AR",
  // PENDIENTE: reemplazar por su correo de contacto personal si tiene uno.
  email: "prensa@libertadavanzamisiones.com.ar",
  telefono: "+54 9 376 432-5224",
  // PENDIENTE: si Adrián tiene sus propias cuentas, reemplazar estas,
  // que hoy son las del espacio en Misiones.
  redes: {
    instagram: "https://www.instagram.com/lalibertadavanzamisiones/",
    facebook: "https://www.facebook.com/share/19ES7BM8Eo/?mibextid=wwXIfr",
    whatsapp: "https://wa.me/5493764325224",
    grupoWhatsapp:
      "https://chat.whatsapp.com/JAD2ROWTt8D0yCpEw8vXRX?s=cl&p=i&ilr=0&amv=0",
  },
} as const;

/**
 * Ejes de trabajo que se muestran en la portada y en /propuestas.
 * PENDIENTE: revisar y reemplazar por las propuestas propias de Adrián.
 * Hoy reflejan los pilares del espacio en Misiones.
 */
export interface Eje {
  clave: string;
  titulo: string;
  resumen: string;
  detalle: string;
}

export const EJES: Eje[] = [
  {
    clave: "economia",
    titulo: "Libertad económica",
    resumen:
      "Menos impuestos y menos trabas para que el que produce en Misiones pueda crecer.",
    detalle:
      "Reglas claras y previsibles para comercios, productores y pymes. Reducción de la presión impositiva provincial, eliminación de tasas superpuestas y simplificación de trámites para que abrir y sostener un emprendimiento deje de ser una carrera de obstáculos.",
  },
  {
    clave: "transparencia",
    titulo: "Transparencia y control",
    resumen:
      "Cada peso público tiene que poder rastrearse, en formato abierto y a tiempo.",
    detalle:
      "Publicación trimestral y en formato abierto de la ejecución presupuestaria, apertura de la información sobre contrataciones y publicidad oficial, y control real del gasto político como condición de cualquier debate serio sobre el presupuesto.",
  },
  {
    clave: "instituciones",
    titulo: "Instituciones fuertes",
    resumen:
      "Respeto por la Constitución, división de poderes y una Justicia independiente.",
    detalle:
      "Idoneidad como requisito para la función pública. Impulso a normas como Ficha Limpia, que impiden que quienes fueron condenados por delitos contra la administración pública vuelvan a administrar recursos de todos los misioneros.",
  },
  {
    clave: "territorio",
    titulo: "Territorio y trabajo",
    resumen:
      "Presencia permanente en toda la provincia, no sólo en tiempos de campaña.",
    detalle:
      "Recorridas y encuentros abiertos en cada municipio para escuchar a vecinos, comerciantes y productores, y convertir esos reclamos en proyectos concretos. La formación de nuevos dirigentes como herramienta para sostener ese trabajo en el tiempo.",
  },
];

export type ClaveCategoria =
  | "politica"
  | "provincia"
  | "legislatura"
  | "economia"
  | "municipios"
  | "comunicados"
  | "agenda";

export interface Categoria {
  clave: ClaveCategoria;
  nombre: string;
  descripcion: string;
}

export const CATEGORIAS: Categoria[] = [
  {
    clave: "politica",
    nombre: "Política",
    descripcion:
      "Definiciones y posicionamientos políticos de Adrián Núñez y del espacio en Misiones.",
  },
  {
    clave: "provincia",
    nombre: "Provincia",
    descripcion:
      "La actualidad de Misiones: gestión, obras, servicios y los temas que afectan a los misioneros.",
  },
  {
    clave: "legislatura",
    nombre: "Legislatura",
    descripcion:
      "Proyectos, sesiones y trabajo parlamentario impulsado desde el espacio.",
  },
  {
    clave: "economia",
    nombre: "Economía",
    descripcion:
      "Impuestos, producción, empleo y el impacto de las reformas en la economía provincial.",
  },
  {
    clave: "municipios",
    nombre: "Municipios",
    descripcion:
      "Lo que pasa en Posadas, Oberá, Eldorado, Iguazú y cada rincón de la provincia.",
  },
  {
    clave: "comunicados",
    nombre: "Comunicados",
    descripcion: "Declaraciones y comunicados oficiales.",
  },
  {
    clave: "agenda",
    nombre: "Agenda",
    descripcion:
      "Actividades, recorridas, encuentros y espacios de formación en todo el territorio.",
  },
];

export const MAPA_CATEGORIAS = new Map<string, Categoria>(
  CATEGORIAS.map((c) => [c.clave, c]),
);

export function nombreCategoria(clave: string): string {
  return MAPA_CATEGORIAS.get(clave)?.nombre ?? "General";
}

export interface EnlaceNav {
  etiqueta: string;
  href: string;
  /** Muestra las secciones de novedades al pasar el mouse. */
  desplegable?: boolean;
}

export const NAVEGACION: EnlaceNav[] = [
  { etiqueta: "Inicio", href: "/" },
  { etiqueta: "Trayectoria", href: "/trayectoria" },
  { etiqueta: "Propuestas", href: "/propuestas" },
  { etiqueta: "Novedades", href: "/noticias", desplegable: true },
  { etiqueta: "Contacto", href: "/contacto" },
];

export const NOTICIAS_POR_PAGINA = 9;
