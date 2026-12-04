begin;

create or replace function private.es_administrador()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
select
    coalesce((select auth.jwt()) ->> 'aal', '') = 'aal2'
        and exists (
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

commit;