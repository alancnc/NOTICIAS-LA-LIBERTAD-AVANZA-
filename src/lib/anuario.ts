/** Datos del Anuario 2026 que usa la portada. */
import type { Cifra } from "./trabajo";

export const CIFRAS: Cifra[] = [
  { valor: "233", etiqueta: "iniciativas presentadas por el bloque en el año" },
  { valor: "4 de 40", etiqueta: "bancas en la Cámara de Representantes" },
  { valor: "+700", etiqueta: "dirigentes reunidos en octubre por una sola ley" },
  { valor: "+2.000", etiqueta: "inscriptos en la Escuela de Dirigentes" },
  { valor: "16", etiqueta: "empresas del Estado que serán auditadas desde enero de 2027" },
  { valor: "74", etiqueta: "municipios con referente propio" },
];

/** Pedidos de informes de 2026, por bloque. Total de la Cámara: 289. */
export const INFORMES = [
  { bloque: "La Libertad Avanza", cantidad: 114 },
  { bloque: "PAyS", cantidad: 59 },
  { bloque: "UCR", cantidad: 43 },
  { bloque: "Oficialismo", cantidad: 29 },
  { bloque: "Algo Nuevo", cantidad: 25 },
  { bloque: "PRO", cantidad: 10 },
  { bloque: "Vida y Valores", cantidad: 4 },
  { bloque: "Partido Libertario", cantidad: 4 },
  { bloque: "Encuentro Misionero", cantidad: 1 },
];

export interface Caso {
  titulo: string;
  dijimos: string;
  paso: string;
  hoy: string;
  imagen: string;
  imagenAlt: string;
  trabajo: string;
}

export const CASOS: Caso[] = [
  {
    titulo: "Las empresas del Estado",
    dijimos: "18 de abril. Catorce pedidos de informes sobre las sociedades con participación estatal.",
    paso: "29 de octubre. La Cámara sancionó por unanimidad la reforma del Tribunal de Cuentas.",
    hoy: "Dieciséis empresas quedan bajo fiscalización desde enero de 2027.",
    imagen: "/trabajo/uso-de-la-palabra.webp",
    imagenAlt: "Adrián Núñez en uso de la palabra en la Cámara de Representantes",
    trabajo: "empresas-del-estado",
  },
  {
    titulo: "La aduana paralela",
    dijimos: "13 de abril. Proyecto para prohibir por ley el anticipo de Ingresos Brutos.",
    paso: "1º de mayo. El gobernador anunció la suspensión del cobro para pymes.",
    hoy: "Está suspendida por doce meses. Seguimos pidiendo una ley.",
    imagen: "/trabajo/ruta.webp",
    imagenAlt: "Adrián Núñez habla por teléfono al costado de una ruta",
    trabajo: "aduana-paralela",
  },
  {
    titulo: "Cómo se vota en Posadas",
    dijimos: "Todo el año, y con más de setecientos dirigentes reunidos en octubre.",
    paso: "19 de noviembre. El Concejo derogó la adhesión a la Ley de Lemas, con nuestros votos.",
    hoy: "Un juzgado suspendió la ordenanza. Estamos juntando firmas para defenderla.",
    imagen: "/trabajo/lemas-escuela.webp",
    imagenAlt: "Adrián Núñez con el cartel No a la Ley de Lemas",
    trabajo: "ley-de-lemas",
  },
];

export interface Mes {
  mes: string;
  imagen: string;
  imagenAlt: string;
  posicion?: string;
  hechos: { dia?: string; texto: string; trabajo?: string }[];
}

export const MESES: Mes[] = [
  {
    mes: "Enero",
    imagen: "/trabajo/mesa-politica.webp",
    imagenAlt: "La Mesa Política de La Libertad Avanza Misiones",
    posicion: "50% 60%",
    hechos: [
      { dia: "19", texto: "Marcamos la prioridad del año: menos impuestos, más trabajo.", trabajo: "aduana-paralela" },
    ],
  },
  {
    mes: "Febrero",
    imagen: "/trabajo/referentes.webp",
    imagenAlt: "Reunión de referentes zonales",
    hechos: [
      { texto: "Se suman Puerto Iguazú, con el concejal Omar Gómez, y Bonpland.", trabajo: "territorio" },
    ],
  },
  {
    mes: "Marzo",
    imagen: "/trabajo/vecinos.webp",
    imagenAlt: "Reunión con vecinos y dirigentes del interior",
    hechos: [
      { texto: "Se suman Andresito, Montecarlo y Colonia Wanda, con la concejal Silvia Lutz.", trabajo: "territorio" },
      { dia: "28", texto: "En Eldorado, primera reunión de toda la representación institucional del espacio." },
    ],
  },
  {
    mes: "Abril",
    imagen: "/trabajo/recinto-adrian.webp",
    imagenAlt: "Adrián Núñez en el uso de la palabra en la Cámara de Representantes",
    hechos: [
      { dia: "13", texto: "Proyecto para prohibir el anticipo de Ingresos Brutos en la ruta.", trabajo: "aduana-paralela" },
      { dia: "18", texto: "Catorce pedidos de informes sobre empresas del Estado.", trabajo: "empresas-del-estado" },
    ],
  },
  {
    mes: "Mayo",
    imagen: "/trabajo/aduana.webp",
    imagenAlt: "Adrián Núñez en un video sobre la aduana paralela",
    hechos: [
      { dia: "1º", texto: "El gobernador anuncia la suspensión de la aduana paralela para pymes.", trabajo: "aduana-paralela" },
    ],
  },
  {
    mes: "Junio",
    imagen: "/trabajo/universidad-fce.webp",
    imagenAlt: "Universitarios por la Libertad en la Facultad de Ciencias Económicas",
    posicion: "50% 65%",
    hechos: [
      { dia: "10", texto: "Primer consejero liberal-libertario en la Facultad de Ciencias Económicas.", trabajo: "juventud-y-universidad" },
      { texto: "Más de trescientos militantes en un mismo encuentro.", trabajo: "territorio" },
    ],
  },
  {
    mes: "Julio",
    imagen: "/trabajo/martin-menem.webp",
    imagenAlt: "Adrián Núñez junto a Martín Menem",
    posicion: "50% 30%",
    hechos: [
      { dia: "4", texto: "Lanzamos la Escuela de Dirigentes en Posadas, con Karina Milei y Martín Menem.", trabajo: "escuela-de-dirigentes" },
    ],
  },
  {
    mes: "Agosto",
    imagen: "/trabajo/escuela-jornada.webp",
    imagenAlt: "Jornada de la Escuela de Dirigentes",
    hechos: [
      { dia: "8", texto: "Primera clase de la Escuela: más de cuatrocientas personas de cincuenta municipios.", trabajo: "escuela-de-dirigentes" },
      { dia: "20", texto: "Ponemos en discusión el negocio de los radares.", trabajo: "radares" },
    ],
  },
  {
    mes: "Septiembre",
    imagen: "/trabajo/banca.webp",
    imagenAlt: "Adrián Núñez en su banca durante una sesión",
    hechos: [
      { dia: "4", texto: "Recibimos al presidente Javier Milei en Puerto Iguazú." },
      { dia: "17", texto: "Seis proyectos para que los policías vuelvan a la calle.", trabajo: "policia-en-la-calle" },
      { dia: "24", texto: "La votación por los informes del Presupuesto termina 19 a 19.", trabajo: "empresas-del-estado" },
    ],
  },
  {
    mes: "Octubre",
    imagen: "/trabajo/militancia.webp",
    imagenAlt: "Dirigentes y militantes de La Libertad Avanza Misiones",
    hechos: [
      { dia: "1º", texto: "Los cuarenta diputados votan tratar el fin de la Ley de Lemas.", trabajo: "ley-de-lemas" },
      { dia: "29", texto: "Se sanciona la reforma del Tribunal de Cuentas.", trabajo: "empresas-del-estado" },
      { texto: "Más de setecientos dirigentes reunidos. Cinco proyectos educativos presentados.", trabajo: "escuela-de-dirigentes" },
    ],
  },
  {
    mes: "Noviembre",
    imagen: "/trabajo/corrientes-equipo.webp",
    imagenAlt: "El equipo en el Congreso de Economía Regional, en Corrientes",
    hechos: [
      { dia: "19", texto: "El Concejo de Posadas deroga la adhesión a la Ley de Lemas.", trabajo: "ley-de-lemas" },
      { dia: "26", texto: "Congreso de Economía Regional en Corrientes.", trabajo: "congreso-corrientes" },
      { dia: "27", texto: "Congreso provincial de la juventud.", trabajo: "juventud-y-universidad" },
      { texto: "Agenda en Washington por los productores yerbateros.", trabajo: "washington" },
    ],
  },
  {
    mes: "Diciembre",
    imagen: "/trabajo/juventud.webp",
    imagenAlt: "Jóvenes de La Libertad Avanza Misiones",
    hechos: [
      { dia: "5", texto: "Delegación misionera en el Congreso Nacional de la Juventud, en Rosario.", trabajo: "juventud-y-universidad" },
      { dia: "10", texto: "Presentamos fórmula propia para presidir la Cámara." },
      { dia: "17", texto: "Insistimos con que la provincia pueda actuar contra el narcomenudeo.", trabajo: "narcomenudeo" },
      { texto: "Salimos a juntar firmas para que Posadas vote sin Ley de Lemas.", trabajo: "ley-de-lemas" },
    ],
  },
];

export const MESA_POLITICA = [
  { area: "Presidente", nombre: "Adrián Núñez" },
  { area: "Secretario político", nombre: "Pablo Correa" },
  { area: "Tesorero", nombre: "Martín Borzi" },
  { area: "Formación", nombre: "Valeria Soczyuk" },
  { area: "Presidenta del bloque", nombre: "Samantha Stekler" },
  { area: "Juventud Misiones", nombre: "Santiago Horianski" },
  { area: "Trabajo territorial", nombre: "Osvaldo Manzoni" },
  { area: "Zona centro", nombre: "Silvina Peragallo" },
  { area: "Zona norte", nombre: "Paola Trinidad" },
  { area: "Afiliaciones", nombre: "Wálter Báez" },
  { area: "Afiliaciones", nombre: "Cristian Sanabria Brites" },
  { area: "Comunicación y redes", nombre: "Matías Bohn" },
  { area: "Marketing digital", nombre: "Alan Cuenca" },
  { area: "Sistemas y programación", nombre: "Lionel Verón" },
];

export const PERFILES = [
  {
    nombre: "Valeria Soczyuk",
    cargo: "Coordinadora general de la Escuela de Dirigentes",
    texto:
      "La levantó desde cero: más de dos mil inscriptos, cupo agotado en tres días y clases en Posadas, Puerto Iguazú y Oberá.",
    imagen: "/trabajo/valeria-soczyuk.webp",
  },
  {
    nombre: "Samantha Stekler",
    cargo: "Diputada provincial y presidenta del bloque",
    texto:
      "Preside el bloque desde septiembre y firmó algunos de los pedidos de informes más duros del año.",
    imagen: "/trabajo/samantha-stekler.webp",
  },
  {
    nombre: "Santiago Horianski",
    cargo: "Concejal de Posadas y responsable de Juventud Misiones",
    texto:
      "Votó el Código Electoral que derogó la adhesión de Posadas a la Ley de Lemas y organizó el primer congreso de la juventud.",
    imagen: "/trabajo/santiago-horianski.webp",
  },
];
