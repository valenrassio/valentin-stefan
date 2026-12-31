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

-- Después: crear el usuario del dueño en Authentication → Users, apagar "Allow new users to sign up" y correr:
-- insert into public.admins select id from auth.users where email = 'MAIL-DEL-DUEÑO';
