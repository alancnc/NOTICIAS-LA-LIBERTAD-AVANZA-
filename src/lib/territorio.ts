/**
 * Referentes y referidos por municipio, agrupados por departamento.
 * Fuente: Anuario 2026, datos al 15 de diciembre de 2026.
 * No incluye 2 referentes provinciales ni a Dos Hermanas (1 referente, 24 referidos).
 * PENDIENTE: la tabla del anuario suma 3 referentes y 4 referidos menos que su
 * propio total de la zona Centro; falta un municipio (¿Capioví?).
 */
export interface Municipio {
  nombre: string;
  referentes: number;
  referidos: number;
}

export const MUNICIPIOS: Record<string, Municipio[]> = {
  "25-de-mayo": [
    { nombre: "25 de Mayo", referentes: 4, referidos: 169 },
    { nombre: "Colonia Aurora", referentes: 3, referidos: 46 },
    { nombre: "Alba Posse", referentes: 2, referidos: 19 },
  ],
  "apostoles": [
    { nombre: "Apóstoles", referentes: 3, referidos: 52 },
    { nombre: "Azara", referentes: 1, referidos: 0 },
    { nombre: "San José", referentes: 1, referidos: 29 },
    { nombre: "Tres Capones", referentes: 0, referidos: 0 },
  ],
  "cainguas": [
    { nombre: "Campo Grande", referentes: 7, referidos: 169 },
    { nombre: "Dos de Mayo", referentes: 7, referidos: 98 },
    { nombre: "Aristóbulo del Valle", referentes: 5, referidos: 85 },
    { nombre: "Salto Encantado", referentes: 3, referidos: 26 },
  ],
  "candelaria": [
    { nombre: "Candelaria", referentes: 4, referidos: 11 },
    { nombre: "Profundidad", referentes: 3, referidos: 18 },
    { nombre: "Santa Ana", referentes: 3, referidos: 85 },
    { nombre: "Cerro Corá", referentes: 2, referidos: 1 },
    { nombre: "Mártires", referentes: 1, referidos: 0 },
    { nombre: "Bonpland", referentes: 1, referidos: 3 },
    { nombre: "Loreto", referentes: 0, referidos: 0 },
  ],
  "capital": [
    { nombre: "Posadas", referentes: 49, referidos: 1064 },
    { nombre: "Garupá", referentes: 9, referidos: 75 },
    { nombre: "Fachinal", referentes: 1, referidos: 6 },
  ],
  "concepcion": [
    { nombre: "Santa María", referentes: 1, referidos: 0 },
    { nombre: "Concepción de la Sierra", referentes: 0, referidos: 0 },
  ],
  "eldorado": [
    { nombre: "Eldorado", referentes: 11, referidos: 246 },
    { nombre: "9 de Julio", referentes: 4, referidos: 106 },
    { nombre: "Colonia Victoria", referentes: 3, referidos: 10 },
    { nombre: "Santiago de Liniers", referentes: 3, referidos: 154 },
    { nombre: "Colonia Delicia", referentes: 2, referidos: 9 },
  ],
  "general-manuel-belgrano": [
    { nombre: "Bernardo de Irigoyen", referentes: 3, referidos: 121 },
    { nombre: "San Antonio", referentes: 2, referidos: 33 },
    { nombre: "Comandante Andresito", referentes: 2, referidos: 26 },
  ],
  "guarani": [
    { nombre: "San Vicente", referentes: 11, referidos: 224 },
    { nombre: "Fracrán", referentes: 2, referidos: 0 },
    { nombre: "El Soberbio", referentes: 1, referidos: 48 },
  ],
  "iguazu": [
    { nombre: "Puerto Iguazú", referentes: 9, referidos: 327 },
    { nombre: "Puerto Esperanza", referentes: 3, referidos: 133 },
    { nombre: "Libertad", referentes: 2, referidos: 87 },
    { nombre: "Colonia Wanda", referentes: 1, referidos: 15 },
  ],
  "leandro-n-alem": [
    { nombre: "Olegario V. Andrade", referentes: 6, referidos: 9 },
    { nombre: "Leandro N. Alem", referentes: 5, referidos: 135 },
    { nombre: "Cerro Azul", referentes: 4, referidos: 22 },
    { nombre: "Almafuerte", referentes: 1, referidos: 0 },
    { nombre: "Arroyo del Medio", referentes: 1, referidos: 7 },
    { nombre: "Caá Yarí", referentes: 1, referidos: 0 },
    { nombre: "Dos Arroyos", referentes: 1, referidos: 0 },
    { nombre: "Gobernador López", referentes: 0, referidos: 0 },
  ],
  "libertador-general-san-martin": [
    { nombre: "Garuhapé", referentes: 4, referidos: 84 },
    { nombre: "Puerto Rico", referentes: 3, referidos: 25 },
    { nombre: "El Alcázar", referentes: 3, referidos: 9 },
    { nombre: "Puerto Leoni", referentes: 1, referidos: 13 },
    { nombre: "Ruiz de Montoya", referentes: 1, referidos: 12 },
  ],
  "montecarlo": [
    { nombre: "Montecarlo", referentes: 6, referidos: 138 },
    { nombre: "Caraguatay", referentes: 4, referidos: 118 },
    { nombre: "Puerto Piray", referentes: 4, referidos: 103 },
  ],
  "obera": [
    { nombre: "Oberá", referentes: 23, referidos: 413 },
    { nombre: "Guaraní", referentes: 4, referidos: 24 },
    { nombre: "Campo Viera", referentes: 3, referidos: 83 },
    { nombre: "Panambí", referentes: 2, referidos: 25 },
    { nombre: "Campo Ramón", referentes: 1, referidos: 19 },
    { nombre: "Colonia Alberdi", referentes: 1, referidos: 1 },
    { nombre: "San Martín", referentes: 1, referidos: 39 },
    { nombre: "General Alvear", referentes: 0, referidos: 0 },
    { nombre: "Los Helechos", referentes: 0, referidos: 0 },
  ],
  "san-ignacio": [
    { nombre: "Jardín América", referentes: 9, referidos: 86 },
    { nombre: "San Ignacio", referentes: 2, referidos: 12 },
    { nombre: "Corpus", referentes: 1, referidos: 1 },
    { nombre: "Gobernador Roca", referentes: 1, referidos: 3 },
    { nombre: "Hipólito Yrigoyen", referentes: 1, referidos: 5 },
    { nombre: "Santo Pipó", referentes: 1, referidos: 0 },
    { nombre: "General Urquiza", referentes: 0, referidos: 0 },
    { nombre: "Colonia Polana", referentes: 0, referidos: 0 },
  ],
  "san-javier": [
    { nombre: "San Javier", referentes: 3, referidos: 75 },
    { nombre: "Itacaruaré", referentes: 1, referidos: 0 },
    { nombre: "Mojón Grande", referentes: 1, referidos: 3 },
    { nombre: "Florentino Ameghino", referentes: 0, referidos: 0 },
  ],
  "san-pedro": [
    { nombre: "San Pedro", referentes: 2, referidos: 53 },
    { nombre: "Pozo Azul", referentes: 1, referidos: 12 },
  ],
};
