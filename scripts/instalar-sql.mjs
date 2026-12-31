// Arma supabase/instalar.sql: el esquema más las piezas y ajustes de lib/cliente.ts.
// Uso: node scripts/instalar-sql.mjs. Se pega una sola vez en el SQL Editor del proyecto del cliente.
import { readFileSync, writeFileSync } from 'node:fs'
import { ajustesIniciales, joyasIniciales } from '../lib/cliente.ts'

const t = (s) => (s ? `'${String(s).replaceAll("'", "''")}'` : 'null')
const filas = joyasIniciales.map(({ id, nombre, tipo, material, img, visible, precio, detalle, ...extra }, i) =>
  `(${t(id)}, ${t(nombre)}, ${t(tipo)}, ${t(material) === 'null' ? "''" : t(material)}, ${t(img)}, ${visible}, ${precio || 'null'}, ${t(detalle)}, ${t(JSON.stringify(extra))}, ${i + 1})`)
writeFileSync('supabase/instalar.sql', `-- Generado con scripts/instalar-sql.mjs. Se corre UNA vez, entero.
begin;

${readFileSync('supabase/esquema.sql', 'utf8').replaceAll('\r', '').split('\n-- Después:')[0].trim()}

insert into public.joyas (id, nombre, tipo, material, img, visible, precio, detalle, extra, orden) values
${filas.join(',\n')};

insert into public.ajustes (id, datos) values (1, ${t(JSON.stringify(ajustesIniciales))});

commit;
`)
