begin;

create or replace function public.crear_cliente_desde_solicitud(
    p_solicitud_id uuid,
    p_razon_social text,
    p_tipo_documento public.tipo_documento,
    p_numero_documento text,
    p_contacto_nombre text,
    p_correo text,
    p_telefono text,
    p_estado public.estado_cliente
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
v_cliente_id uuid;
    v_solicitud public.solicitudes%rowtype;
begin
    if not private.es_administrador() then
        raise exception 'Acceso no autorizado' using errcode = '42501';
end if;

select *
into v_solicitud
from public.solicitudes
where id = p_solicitud_id
    for update;

if not found then
        raise exception 'La solicitud no existe';
end if;

    if v_solicitud.cliente_id is not null then
        raise exception 'La solicitud ya tiene un cliente vinculado';
end if;

insert into public.clientes (
    razon_social,
    tipo_documento,
    numero_documento,
    contacto_nombre,
    correo,
    telefono,
    estado
)
values (
           trim(p_razon_social),
           p_tipo_documento,
           trim(p_numero_documento),
           trim(p_contacto_nombre),
           lower(trim(p_correo)),
           trim(p_telefono),
           p_estado
       )
    returning id into v_cliente_id;

update public.solicitudes
set cliente_id = v_cliente_id
where id = p_solicitud_id;

return v_cliente_id;
end;
$$;

revoke all on function public.crear_cliente_desde_solicitud(
    uuid, text, public.tipo_documento, text, text, text, text, public.estado_cliente
    ) from public, anon, authenticated;

grant execute on function public.crear_cliente_desde_solicitud(
    uuid, text, public.tipo_documento, text, text, text, text, public.estado_cliente
) to authenticated;

commit;