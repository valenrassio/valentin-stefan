# Valentin Stefan Joyas

Web en Next.js, exportada como sitio estático.

- `npm run dev`: abrirla en la compu.
- `npm run build`: genera `out/`. Para GitHub Pages, con `NEXT_PUBLIC_BASE_PATH=/valentin-stefan`; para Vercel, sin esa variable.
- `bash scripts/publicar.sh`: compila y publica en GitHub Pages (rama `gh-pages`).

## Qué es la base y qué es del cliente

**Base (no se toca por cliente):** `lib/datos.ts`, `lib/tienda.tsx`, `lib/supabase.ts`, `components/Panel.tsx`, `components/Aparecer.tsx`, `supabase/esquema.sql`.

**Del cliente:** `lib/cliente.ts` (datos, tipos y piezas), `public/img`, el logo (`components/Logo.tsx`, `app/icon.svg`), las páginas, `app/globals.css`, y el nombre del repo en `scripts/publicar.sh`.

## Conectar Supabase

Cada cliente va en su propio proyecto; nunca se comparte entre clientes.

1. Correr `supabase/esquema.sql`, cargar las piezas iniciales y dar de alta al dueño (al final del archivo).
2. Copiar `.env.example` a `.env.local` y completar con la URL y la clave **publicable** (en Vercel, las mismas variables).
3. El panel pasa solo a pedir usuario. Sin variables, sigue en modo muestra.

Al publicar la versión definitiva, sacar `robots` de `app/layout.tsx`.
