begin;

create index if not exists solicitudes_deduplicacion_idx
    on public.solicitudes (
    lower(trim(correo)),
    tipo,
    fecha_creacion desc
    );

create or replace function public.registrar_solicitud(
    p_cliente text,
    p_correo text,
    p_telefono text,
    p_tipo text,
    p_detalles text
)
returns text
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
v_correo text := lower(trim(p_correo));
    v_detalles text := lower(regexp_replace(trim(p_detalles), '[[:space:]]+', ' ', 'g'));
    v_lock_key bigint;
begin
    if not exists (
        select 1
        from public.servicios
        where id = p_tipo and activo = true
    ) then
        return 'servicio_no_disponible';
end if;

    v_lock_key := pg_catalog.hashtextextended(
        pg_catalog.jsonb_build_array(
            v_correo,
            p_tipo,
            v_detalles
        )::text,
        0
    );

    perform pg_catalog.pg_advisory_xact_lock(v_lock_key);

    if exists (
        select 1
        from public.solicitudes
        where lower(trim(correo)) = v_correo
          and tipo = p_tipo
          and lower(regexp_replace(trim(detalles), '[[:space:]]+', ' ', 'g')) = v_detalles
          and fecha_creacion >= clock_timestamp() - interval '30 minutes'
    ) then
        return 'duplicada';
end if;

insert into public.solicitudes (
    cliente,
    correo,
    telefono,
    tipo,
    detalles
) values (
             trim(p_cliente),
             v_correo,
             trim(p_telefono),
             p_tipo,
             trim(p_detalles)
         );

return 'registrada';
end;
$$;

revoke all on function public.registrar_solicitud(
    text, text, text, text, text
    ) from public, anon, authenticated, service_role;

grant execute on function public.registrar_solicitud(
    text, text, text, text, text
) to service_role;

revoke insert on public.solicitudes from service_role;

commit;