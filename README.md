# Valentin Stefan Joyas

Web en Next.js, exportada como sitio estático.

- `npm run dev`: abrirla en la compu.
- `npm run build`: genera `out/`. Para GitHub Pages, con `NEXT_PUBLIC_BASE_PATH=/valentin-stefan`; para Vercel, sin esa variable.
- `bash scripts/publicar.sh`: compila y publica en GitHub Pages (rama `gh-pages`).

El panel (`/admin/`) es de muestra: guarda en el navegador. Para conectarlo a Supabase se cambian `leer()` y `guardar()` en `lib/tienda.tsx`, y se agrega el ingreso con usuario.
Al publicar la versión definitiva, sacar `robots` de `app/layout.tsx`.
