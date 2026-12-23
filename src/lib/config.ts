/**
 * Configuración central del sitio personal de Adrián Núñez.
 * Editar acá los datos personales, redes y contacto.
 */

export const SITIO = {
  nombre: "Adrián Núñez",
  nombreCorto: "Adrián Núñez",
  rol: "Presidente de La Libertad Avanza Misiones",
  anio: 2026,
  espacio: "La Libertad Avanza",
  provincia: "Misiones",
  titulo: "Adrián Núñez | La Libertad Avanza Misiones",
  descripcion:
    "El trabajo de Adrián Núñez durante 2026: proyectos, sesiones, recorridas y resultados de La Libertad Avanza en Misiones.",
  // Cambiar por el dominio propio una vez configurado en Vercel.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://noticias-la-libertad-avanza.vercel.app",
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

/** Lo que sigue: compromisos del cierre del Anuario 2026 (/propuestas). */
export interface Propuesta {
  titulo: string;
  resumen: string;
  detalle: string;
  /** Capítulo de trabajo relacionado, si hay. */
  trabajo?: string;
}

export const PROPUESTAS: Propuesta[] = [
  {
    titulo: "Terminar con los lemas",
    resumen: "Que gane el que tiene más votos, en Posadas y en toda la provincia.",
    detalle:
      "El proyecto que firmamos junto a la UCR y al PRO deroga la Ley de Lemas en todo Misiones. La Cámara votó por unanimidad tratarlo. Falta que lo vote.",
    trabajo: "ley-de-lemas",
  },
  {
    titulo: "Votar con boleta única",
    resumen: "Una sola boleta, la misma para todos, y ficha limpia para ser candidato.",
    detalle:
      "La boleta sábana premia al que tiene estructura para imprimir papel. La Boleta Única Misionera iguala las condiciones, y Ficha Limpia deja afuera a quien tiene una condena confirmada en segunda instancia.",
    trabajo: "ley-de-lemas",
  },
  {
    titulo: "Auditar de verdad",
    resumen: "Que lo que se audita en los papeles se audite en los hechos.",
    detalle:
      "Desde enero de 2027, dieciséis empresas del Estado quedan bajo fiscalización del Tribunal de Cuentas. Vamos a seguir de cerca que esas cuentas se muestren.",
    trabajo: "empresas-del-estado",
  },
  {
    titulo: "Sacarle peso al que produce",
    resumen: "Eliminar por ley el anticipo de Ingresos Brutos en la ruta.",
    detalle:
      "Hoy está suspendido por decisión administrativa, y la suspensión vence. Una ley es la diferencia entre un alivio y un derecho.",
    trabajo: "aduana-paralela",
  },
  {
    titulo: "Que la policía vuelva a la calle",
    resumen: "Efectivos en los barrios, no en la puerta de un funcionario.",
    detalle:
      "Los seis proyectos sobre la policía y los seis sobre narcomenudeo siguen sin tratamiento. Vamos a insistir hasta que se discutan.",
    trabajo: "policia-en-la-calle",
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
}

export const NAVEGACION: EnlaceNav[] = [
  { etiqueta: "Inicio", href: "/" },
  { etiqueta: "Trabajo 2026", href: "/trabajo" },
  { etiqueta: "Lo que sigue", href: "/propuestas" },
  { etiqueta: "Trayectoria", href: "/trayectoria" },
  { etiqueta: "Equipo", href: "/equipo" },
  { etiqueta: "Novedades", href: "/noticias" },
  { etiqueta: "Contacto", href: "/contacto" },
];

export const NOTICIAS_POR_PAGINA = 9;
