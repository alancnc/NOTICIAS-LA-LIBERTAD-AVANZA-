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

Categorías disponibles: `politica`, `provincia`, `legislatura`, `economia`,
`municipios`, `comunicados`, `agenda` (se configuran en `src/lib/config.ts`).

## Pendiente de completar

Estos puntos están marcados en el código y esperan contenido real:

- **Biografía y recorrido** — `src/app/trayectoria/page.tsx` tiene dos bloques
  "Sección en preparación" para reemplazar por el texto definitivo.
- **Retrato** — la portada (`src/app/page.tsx`) muestra el emblema del espacio
  donde debería ir una foto de Adrián.
- **Propuestas** — `EJES` en `src/lib/config.ts` hoy refleja los pilares del
  espacio; conviene reemplazarlo por las propuestas propias.
- **Rol/cargo** — el campo `rol` en `src/lib/config.ts`.
- **Redes y correo** — hoy son los del espacio en Misiones; reemplazar si tiene
  cuentas propias.
- **Video del hero** — `src/components/Hero.tsx` usa un clip de referencia que
  debe cambiarse por material propio.
- **Novedades de ejemplo** — seis de las notas en `content/noticias/` son textos
  de muestra; conviene reemplazarlos por novedades reales.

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
content/noticias/        Novedades en Markdown
public/noticias/         Imágenes de las novedades
src/app/                 Páginas (App Router)
src/components/          Componentes de UI
src/lib/config.ts        Datos personales, ejes, categorías, navegación
src/lib/noticias.ts      Lectura y procesamiento de las novedades
```

## Personalización

- **Colores**: paleta violeta en `src/app/globals.css` (variables `--color-lla-*`
  y `--color-acento`).
- **Logo**: `public/aguila-lla.png` y `public/logo-lla-misiones.png`.
- **Datos personales, ejes y navegación**: `src/lib/config.ts`.
