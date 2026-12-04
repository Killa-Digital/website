begin;

create table public.actividad_auditoria (
                                            id bigint generated always as identity primary key,
                                            administrador_id uuid,
                                            administrador_nombre text,
                                            origen text not null check (origen in ('administrador', 'formulario_publico', 'sistema')),
                                            entidad text not null check (entidad in ('solicitudes', 'clientes', 'administradores')),
                                            entidad_id uuid not null,
                                            accion text not null check (accion in ('creacion', 'actualizacion', 'eliminacion')),
                                            campos_modificados text[] not null default '{}',
                                            cambios jsonb not null default '{}'::jsonb,
                                            fecha_creacion timestamptz not null default now()
);

create index actividad_auditoria_fecha_idx
    on public.actividad_auditoria (fecha_creacion desc, id desc);

create index actividad_auditoria_administrador_idx
    on public.actividad_auditoria (administrador_id, fecha_creacion desc);

create index actividad_auditoria_entidad_idx
    on public.actividad_auditoria (entidad, entidad_id);

alter table public.actividad_auditoria enable row level security;

revoke all on table public.actividad_auditoria
    from public, anon, authenticated, service_role;

revoke all on sequence public.actividad_auditoria_id_seq
    from public, anon, authenticated, service_role;

grant select on public.actividad_auditoria to authenticated;

create policy actividad_auditoria_select
on public.actividad_auditoria
for select to authenticated
               using ((select private.es_administrador()));

create or replace function private.registrar_actividad()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
v_usuario uuid := auth.uid();
    v_nombre text;
    v_origen text := 'sistema';
    v_entidad_id uuid;
    v_accion text;
    v_anterior jsonb := '{}'::jsonb;
    v_nuevo jsonb := '{}'::jsonb;
    v_campos text[] := '{}';
    v_cambios jsonb := '{}'::jsonb;
    v_campo text;
begin
    if v_usuario is not null then
select nombre into v_nombre
from public.administradores
where user_id = v_usuario and activo = true;

if found then
            v_origen := 'administrador';
end if;
end if;

    if tg_op = 'INSERT' then
        v_nuevo := to_jsonb(new);
        v_accion := 'creacion';

        if tg_table_name = 'solicitudes'
            and auth.role() = 'service_role'
            and v_usuario is null then
            v_origen := 'formulario_publico';
end if;

    elsif tg_op = 'UPDATE' then
        v_anterior := to_jsonb(old);
        v_nuevo := to_jsonb(new);
        v_accion := 'actualizacion';

    elsif tg_op = 'DELETE' then
        v_anterior := to_jsonb(old);
        v_accion := 'eliminacion';
end if;

    if tg_table_name = 'administradores' then
        v_entidad_id := coalesce(
            v_nuevo ->> 'user_id',
            v_anterior ->> 'user_id'
        )::uuid;
else
        v_entidad_id := coalesce(
            v_nuevo ->> 'id',
            v_anterior ->> 'id'
        )::uuid;
end if;

    if tg_op = 'UPDATE' then
select coalesce(array_agg(key order by key), '{}'::text[])
into v_campos
from jsonb_each(v_nuevo)
where value is distinct from (v_anterior -> key)
    and key not in ('fecha_actualizacion');

if cardinality(v_campos) = 0 then
            return new;
end if;

        foreach v_campo in array v_campos loop
            if v_campo in (
                'estado',
                'monto_cotizado',
                'cliente_id',
                'tipo',
                'rol',
                'activo'
            ) then
                v_cambios := v_cambios || jsonb_build_object(
                    v_campo,
                    jsonb_build_object(
                        'anterior', v_anterior -> v_campo,
                        'nuevo', v_nuevo -> v_campo
                    )
                );
end if;
end loop;
    elsif tg_op = 'INSERT' and tg_table_name = 'solicitudes' then
        v_cambios := jsonb_build_object(
            'tipo', v_nuevo -> 'tipo',
            'estado', v_nuevo -> 'estado'
        );
end if;

insert into public.actividad_auditoria (
    administrador_id,
    administrador_nombre,
    origen,
    entidad,
    entidad_id,
    accion,
    campos_modificados,
    cambios
) values (
             v_usuario,
             v_nombre,
             v_origen,
             tg_table_name,
             v_entidad_id,
             v_accion,
             v_campos,
             v_cambios
         );

if tg_op = 'DELETE' then
        return old;
end if;

return new;
end;
$$;

revoke all on function private.registrar_actividad()
    from public, anon, authenticated, service_role;

create trigger solicitudes_auditoria
    after insert or update or delete on public.solicitudes
    for each row execute function private.registrar_actividad();

create trigger clientes_auditoria
    after insert or update or delete on public.clientes
    for each row execute function private.registrar_actividad();

create trigger administradores_auditoria
    after insert or update or delete on public.administradores
    for each row execute function private.registrar_actividad();

commit;