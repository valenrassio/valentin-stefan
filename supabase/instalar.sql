-- Generado con scripts/instalar-sql.mjs. Se corre UNA vez, entero.
begin;

-- Base común a todos los clientes. Se corre una vez en el proyecto propio de cada uno.
-- Regla: cualquiera lee lo visible; escribe solamente quien está en public.admins.

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
-- Sin políticas a propósito: desde la web nadie la lee ni la escribe, así nadie se da permisos solo.
revoke all on public.admins from anon, authenticated;

create function public.es_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
revoke all on function public.es_admin() from public;
grant execute on function public.es_admin() to anon, authenticated;

create table public.joyas (
  id text primary key,
  nombre text not null check (length(trim(nombre)) > 0),
  tipo text not null,
  material text not null default '',
  img text not null,
  visible boolean not null default true,
  precio bigint check (precio >= 0),
  detalle text,
  extra jsonb not null default '{}',
  orden int not null default 0,
  creada timestamptz not null default now()
);
create table public.ajustes (
  id int primary key check (id = 1),
  datos jsonb not null default '{}'
);
alter table public.joyas enable row level security;
alter table public.ajustes enable row level security;
revoke all on public.joyas, public.ajustes from anon, authenticated;
grant select on public.joyas, public.ajustes to anon, authenticated;
grant insert, update, delete on public.joyas, public.ajustes to authenticated;

create policy "leer lo visible" on public.joyas for select to anon, authenticated using (visible or (select public.es_admin()));
create policy "admin agrega" on public.joyas for insert to authenticated with check ((select public.es_admin()));
create policy "admin cambia" on public.joyas for update to authenticated using ((select public.es_admin())) with check ((select public.es_admin()));
create policy "admin borra" on public.joyas for delete to authenticated using ((select public.es_admin()));
create policy "leer ajustes" on public.ajustes for select to anon, authenticated using (true);
create policy "admin agrega" on public.ajustes for insert to authenticated with check ((select public.es_admin()));
create policy "admin cambia" on public.ajustes for update to authenticated using ((select public.es_admin())) with check ((select public.es_admin()));

-- Fotos: el bucket es público para verlas; solo el admin sube. 5 MB y solo imágenes.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']);
create policy "admin sube fotos" on storage.objects for insert to authenticated with check (bucket_id = 'fotos' and (select public.es_admin()));

insert into public.joyas (id, nombre, tipo, material, img, visible, precio, detalle, extra, orden) values
('elefante', 'Elefante', 'Dijes', '', '/img/elefante.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"28","coleccion":"naturaleza","destacada":true}', 1),
('argollas-trenzadas', 'Argollas trenzadas', 'Aros', 'Plata', '/img/argollas-trenzadas.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"7"}', 2),
('anillo-piedra-celeste', 'Anillo piedra celeste', 'Anillos', '', '/img/anillo-celeste.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"3,5","extraUsd":"25"}', 3),
('aros-largos-con-piedra', 'Aros largos con piedra', 'Aros', 'Plata', '/img/aros-largos.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"5","extraUsd":"18"}', 4),
('pulsera-de-perlas', 'Pulsera de perlas', 'Pulseras', '', '/img/pulsera-perlas.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"4","coleccion":"perlas","extraUsd":"20"}', 5),
('vibora', 'Víbora', 'Dijes', '', '/img/vibora.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"6","coleccion":"naturaleza","extraUsd":"22","destacada":true}', 6),
('aros-gota', 'Aros gota', 'Aros', 'Plata', '/img/aros-gota.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"8"}', 7),
('clave-de-sol', 'Clave de sol', 'Dijes', 'Plata', '/img/clave-de-sol.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"4","coleccion":"pasiones","extraUsd":"12"}', 8),
('rosa', 'Rosa', 'Dijes', '', '/img/rosa.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"14","coleccion":"naturaleza"}', 9),
('aros-de-perla', 'Aros de perla', 'Aros', 'Plata', '/img/aros-perla.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"6","coleccion":"perlas","extraUsd":"15"}', 10),
('negro-y-plateado', 'Conjunto negro y plateado', 'Collares', 'Collar y aros', '/img/negro-plateado.jpg', true, null, 'Dije rectangular con relieve plateado sobre fondo negro. Los aros repiten el mismo diseño en chico.', '{"modo":"dolar","metal":"Plata","gramos":"22","extraUsd":"15","destacada":true,"galeria":["/img/negro-plateado-aro.jpg","/img/negro-plateado-detalle.jpg"],"partes":["Conjunto","Solo collar","Solo aros"]}', 11),
('bicicleta', 'Bicicleta', 'Dijes', 'Plata', '/img/bicicleta.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"5","coleccion":"pasiones","extraUsd":"14"}', 12),
('aros-corazon-con-piedra', 'Aros corazón con piedra', 'Aros', 'Plata', '/img/aros-corazon.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"4","extraUsd":"16"}', 13),
('escalera-real', 'Escalera real', 'Dijes', '', '/img/escalera-real.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"18","coleccion":"pasiones","extraUsd":"30"}', 14),
('aros-colgantes-corazon', 'Aros colgantes corazón', 'Aros', '', '/img/aros-colgantes.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"3,5","extraUsd":"10"}', 15),
('alianzas-clasicas', 'Alianzas clásicas', 'Alianzas', 'Plata u oro', '/img/alianzas.jpg', true, null, null, '{"modo":"dolar","metal":"Plata","gramos":"8","gramosOro":"12","pagina":"/alianzas/","destacada":true,"ancha":"/img/alianzas-ancha.jpg"}', 16);

insert into public.ajustes (id, datos) values (1, '{"whatsapp":"","horarios":"","portadaTitulo":"Collares con dijes","portadaImg":"/img/portada.jpg","alianzasTitulo":"Alianzas","alianzasImg":"/img/alianzas-ancha.jpg","joyeroTitulo":"Valentín Stefan","joyeroTexto":"Diseña y fabrica joyas en Villa de Merlo, San Luis.\n\nTrabaja en plata y en oro, y hace piezas a medida a partir de una foto, un dibujo o una idea.","joyeroImg":"/img/rosa.jpg","dolarTipo":"blue","usdPlata":"6","usdOro":"160","redondeo":"100","tiposImg":{"Aros":"/img/argollas-trenzadas.jpg","Dijes":"/img/vibora.jpg","Anillos":"/img/anillo-celeste.jpg","Pulseras":"/img/pulsera-perlas.jpg"},"franjaJoya":"negro-y-plateado","franjaImg":"/img/negro-plateado-ancha.jpg","franjaTitulo":"Negro y plateado","medidaImg":"/img/portada.jpg","medidaTitulo":"Diseño y fabricación\nde joyas a medida","cuidadosIntro":"Sacate las joyas para bañarte, nadar, dormir o usar productos de limpieza. Con eso ya duran mucho más.","cuidados":[{"titulo":"Plata","texto":"Es normal que se oscurezca con el tiempo: no está dañada. Se limpia con un paño suave para plata. Guardala seca, en una bolsita cerrada y separada de otras piezas."},{"titulo":"Oro","texto":"Lavala con agua tibia, jabón neutro y un cepillo muy suave. Enjuagá y secá bien. Guardala aparte, porque se puede rayar con otras joyas."},{"titulo":"Perlas","texto":"Ponételas al final, después del perfume y las cremas. Al sacártelas, pasales un paño suave. No las dejes en remojo."},{"titulo":"Piedras","texto":"Evitá los golpes y los cambios bruscos de temperatura. Si notás que una piedra se mueve, no la uses hasta que la revise un joyero."},{"titulo":"Terminación oxidada","texto":"El tono oscuro es parte del diseño. No uses líquidos para limpiar plata, porque lo borran."}],"medidas":[{"titulo":"Anillo","texto":"Rodeá la base del dedo con un hilo o una tira de papel, sin apretar. Marcá dónde se juntan las puntas y medí el largo en milímetros. Tiene que pasar cómodo por el nudillo."},{"titulo":"Pulsera","texto":"Medí el contorno de la muñeca y sumale uno o dos centímetros, según cuán suelta te guste."},{"titulo":"Cadena","texto":"Medí una que ya te quede bien, abierta y estirada, de punta a punta."}],"medida":{"pieza":[{"id":"anillo","nombre":"Anillo","img":"/img/anillo-celeste.jpg","visible":true},{"id":"alianzas","nombre":"Alianzas","img":"/img/alianzas.jpg","visible":true},{"id":"dije","nombre":"Dije","img":"/img/rosa.jpg","visible":true},{"id":"cadena","nombre":"Cadena","img":"","visible":true},{"id":"aros","nombre":"Aros","img":"/img/aros-gota.jpg","visible":true},{"id":"pulsera","nombre":"Pulsera","img":"/img/pulsera-perlas.jpg","visible":true},{"id":"otra","nombre":"Otra cosa","img":"","visible":true}],"estilo:anillo":[{"id":"liso","nombre":"Liso","img":"","visible":true},{"id":"sello","nombre":"Sello","img":"","visible":true},{"id":"piedra","nombre":"Con piedra","img":"/img/anillo-celeste.jpg","visible":true},{"id":"trenzado","nombre":"Trenzado","img":"","visible":true},{"id":"figura","nombre":"Con una figura","img":"","visible":true}],"estilo:alianzas":[{"id":"clasicas","nombre":"Clásicas","img":"/img/alianzas.jpg","visible":true},{"id":"planas","nombre":"Planas","img":"","visible":true},{"id":"con-piedra","nombre":"Con piedra","img":"","visible":true},{"id":"dos-metales","nombre":"De dos metales","img":"","visible":true}],"estilo:dije":[{"id":"inicial","nombre":"Inicial o nombre","img":"","visible":true},{"id":"animal","nombre":"Animal","img":"/img/elefante.jpg","visible":true},{"id":"simbolo","nombre":"Símbolo","img":"/img/clave-de-sol.jpg","visible":true},{"id":"medalla","nombre":"Medalla","img":"","visible":true},{"id":"foto","nombre":"Foto grabada","img":"","visible":true}],"estilo:cadena":[{"id":"fina","nombre":"Fina","img":"","visible":true},{"id":"gruesa","nombre":"Gruesa","img":"","visible":true},{"id":"grumet","nombre":"Grumet","img":"","visible":true},{"id":"rolo","nombre":"Rolo","img":"","visible":true}],"estilo:aros":[{"id":"argolla","nombre":"Argolla","img":"/img/argollas-trenzadas.jpg","visible":true},{"id":"pasante","nombre":"Pasante","img":"","visible":true},{"id":"colgante","nombre":"Colgante","img":"/img/aros-colgantes.jpg","visible":true},{"id":"piedra","nombre":"Con piedra","img":"/img/aros-largos.jpg","visible":true}],"estilo:pulsera":[{"id":"cadena","nombre":"De cadena","img":"","visible":true},{"id":"perlas","nombre":"Con perlas","img":"/img/pulsera-perlas.jpg","visible":true},{"id":"rigida","nombre":"Rígida","img":"","visible":true},{"id":"dijes","nombre":"Con dijes","img":"","visible":true}],"metal":[{"id":"plata","nombre":"Plata","img":"","visible":true},{"id":"oro","nombre":"Oro","img":"","visible":true},{"id":"plata-oro","nombre":"Plata con oro","img":"","visible":true}],"terminacion":[{"id":"brillante","nombre":"Brillante","img":"","visible":true},{"id":"mate","nombre":"Mate","img":"","visible":true},{"id":"martillado","nombre":"Martillado","img":"","visible":true},{"id":"oxidado","nombre":"Oxidado","img":"","visible":true}],"piedra":[{"id":"sin","nombre":"Sin piedra","img":"","visible":true},{"id":"circonia","nombre":"Circonia","img":"","visible":true,"color":"#e9eef2"},{"id":"perla","nombre":"Perla","img":"","visible":true,"color":"#efe6d8"},{"id":"turquesa","nombre":"Turquesa","img":"","visible":true,"color":"#3fb8b0"},{"id":"amatista","nombre":"Amatista","img":"","visible":true,"color":"#8a5bb0"},{"id":"granate","nombre":"Granate","img":"","visible":true,"color":"#8c1c2c"},{"id":"onix","nombre":"Ónix","img":"","visible":true,"color":"#151515"}]},"colecciones":[{"slug":"naturaleza","nombre":"Naturaleza","frase":"Un elefante, una víbora, una rosa.","img":"/img/vibora.jpg","visible":true},{"slug":"pasiones","nombre":"Pasiones","frase":"La música, la bici, una buena mano de cartas.","img":"/img/clave-de-sol.jpg","visible":true},{"slug":"perlas","nombre":"Perlas","frase":"En fila o de a una.","img":"/img/aros-perla.jpg","visible":true}]}');

commit;
