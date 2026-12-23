# Adrián Núñez — Sitio personal

Sitio personal de Adrián Núñez (La Libertad Avanza, Misiones). Construido con
Next.js 16, TypeScript y Tailwind CSS v4. Las novedades se cargan desde archivos
Markdown en `content/noticias/`, sin base de datos ni panel de administración.

## Cómo se actualiza la web

Este proyecto está pensado para que **le pidas los cambios a Claude por chat**
(una novedad nueva, una corrección, un cambio de diseño) y Claude:

1. Crea o edita el archivo correspondiente.
2. Hace commit y push a este repositorio.
3. Vercel detecta el push y publica la nueva versión automáticamente (~30-60 seg).

No hace falta tocar código ni entrar a ningún panel para publicar.

### Formato de una novedad

Cada novedad es un archivo `.md` en `content/noticias/`:

```markdown
---
titulo: "Título de la nota"
bajada: "Copete o resumen de 1-2 líneas que aparece en las tarjetas."
fecha: "2026-07-29"
categoria: "agenda"
autor: "Prensa"
destacada: true
urgente: false
etiquetas: ["etiqueta1", "etiqueta2"]
imagen: "/noticias/mi-imagen.jpg"
imagenAlt: "Descripción de la imagen"
---

Primer párrafo...

## Subtítulo opcional

Más contenido en Markdown (negritas, listas, citas, tablas).
```

Con `borrador: true` la nota queda guardada pero no se publica.

Categorías disponibles: `politica`, `provincia`, `legislatura`, `economia`,
`municipios`, `comunicados`, `agenda` (se configuran en `src/lib/config.ts`).

### Formato de un tema de trabajo

Cada tema de "Trabajo 2026" es un `.md` en `content/trabajo/`. Aparece solo en la
portada, en `/trabajo` y en su propia página. Obligatorios: `orden`, `titulo`,
`resumen`, `tema`, `imagen`, `imagenAlt`. Opcionales: `estado`, `posicion`,
`cita`, `citaFecha`, `cifras`, `galeria`, `video` (ruta sin extensión: necesita
`.mp4` y `.jpg`), `videoTitulo`, `videoHorizontal`, `enlace`, `enlaceTexto`, `grafico`.

Las cifras de portada, la cronología, los casos y el equipo están en
`src/lib/anuario.ts`; los referentes por municipio, en `src/lib/territorio.ts`.

## Pendiente de completar

- **Biografía** de Adrián en `src/app/trayectoria/page.tsx`.
- **Redes y correo**: hoy son los del espacio en Misiones.
- **Municipios**: falta el detalle de algunos con referente (`src/lib/territorio.ts`).
- **Novedades de muestra**: seis notas de `content/noticias/` son textos de
  ejemplo y están como `borrador: true`.

## Despliegue en Vercel

### 1. Conectar el repositorio

1. Entrá a [vercel.com](https://vercel.com) e iniciá sesión con GitHub.
2. **Add New → Project**, elegí este repositorio e importalo.
3. Vercel detecta Next.js automáticamente. Dejá el Root Directory en `/`.
4. **Deploy**.

### 2. Dominio propio

1. En el proyecto: **Settings → Domains**.
2. Escribí tu dominio y cargá en tu proveedor los registros DNS que indique
   (normalmente un `A` a `76.76.21.21` o un `CNAME` a `cname.vercel-dns.com`).
3. El certificado HTTPS se emite solo.

### 3. Variable de entorno

Para que las metaetiquetas, el sitemap y el RSS usen el dominio real:

```
NEXT_PUBLIC_SITE_URL=https://tudominio.com.ar
```

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm run start    # sirve el build
```

## Estructura

```
content/trabajo/         Temas del año, en Markdown
content/noticias/        Novedades en Markdown
public/trabajo/          Fotos del trabajo del año
public/video/            Videos y sus portadas
public/render/           Imagen para compartir en redes
src/app/                 Páginas (App Router)
src/components/          Componentes de UI
src/lib/                 Configuración, datos y lectura del contenido
```

## Diseño

Tapa de revista: fondo tiza (`#fff8f6`), titulares enormes en magenta (`#db3c8a`)
y texto en verde bosque (`#00522d`). Sin sombras, degradados ni tarjetas; las
fotos van a sangre, sin esquinas redondeadas. La navegación son los dos círculos
de las esquinas. Todo está definido en `src/app/globals.css`.

La referencia usa Beni y Clash Grotesk. Hasta tener esas fuentes, los titulares
van en Anton y el texto en Inter, las dos libres.
