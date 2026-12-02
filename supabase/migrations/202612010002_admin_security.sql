begin;

-- Esquema privado para funciones de autorización.
create schema if not exists private;

revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

-- Comprueba si el usuario actual es un administrador activo.
create or replace function private.es_administrador()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
select exists (
    select 1
    from public.administradores
    where user_id = (select auth.uid())
      and activo = true
);
$$;

revoke all on function private.es_administrador()
    from public, anon, authenticated;

grant execute on function private.es_administrador()
to authenticated;


-- Permisos de PostgreSQL.
grant usage on schema public to authenticated;

grant select on public.administradores to authenticated;
grant select on public.servicios to authenticated;

grant select, insert, update
    on public.clientes to authenticated;

grant select on public.solicitudes to authenticated;

grant update (cliente_id, estado, monto_cotizado, notas_internas)
    on public.solicitudes to authenticated;

grant usage on sequence public.clientes_numero_seq
    to authenticated;


-- Administradores: consultar su propio perfil.
create policy administradores_select
on public.administradores
for select to authenticated
               using (
               user_id = (select auth.uid())
               and activo = true
               );


-- Servicios: consulta administrativa.
create policy servicios_select
on public.servicios
for select to authenticated
               using ((select private.es_administrador()));


-- Clientes: consulta, registro y actualización.
create policy clientes_select
on public.clientes
for select to authenticated
               using ((select private.es_administrador()));

create policy clientes_insert
on public.clientes
for insert to authenticated
with check ((select private.es_administrador()));

create policy clientes_update
on public.clientes
for update to authenticated
                      using ((select private.es_administrador()))
    with check ((select private.es_administrador()));


-- Solicitudes: consulta y actualización.
create policy solicitudes_select
on public.solicitudes
for select to authenticated
               using ((select private.es_administrador()));

create policy solicitudes_update
on public.solicitudes
for update to authenticated
               using ((select private.es_administrador()))
    with check ((select private.es_administrador()));

commit;