begin;

create or replace function public.obtener_dashboard()
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
v_resultado jsonb;
begin
    if not private.es_administrador() then
        raise exception 'Acceso no autorizado' using errcode = '42501';
end if;

with resumen_solicitudes as (
    select
        count(*) as total,
        count(*) filter (where estado = 'nuevo') as nuevos,
        count(*) filter (where estado = 'cotizado') as cotizados,
        count(*) filter (where estado = 'en_desarrollo') as en_curso,
        count(*) filter (where estado = 'entregado') as entregados,
        count(*) filter (where estado = 'cancelado') as cancelados,
        count(*) filter (where cliente_id is not null) as vinculados,
        coalesce(
                sum(monto_cotizado) filter (
            where estado in ('cotizado', 'en_desarrollo')
                ), 0
        ) as pipeline
    from public.solicitudes
),
     resumen_clientes as (
         select
             count(*) as total,
             count(*) filter (where estado = 'activo') as activos,
             count(*) filter (where estado = 'prospecto') as prospectos,
             count(*) filter (where estado = 'inactivo') as inactivos
         from public.clientes
     ),
     meses as (
         select generate_series(
                        date_trunc('month', now() at time zone 'America/Lima') - interval '5 months',
                        date_trunc('month', now() at time zone 'America/Lima'),
                        interval '1 month'
                ) as mes
     ),
     actividad as (
         select
             to_char(m.mes, 'YYYY-MM') as periodo,
             count(s.id) as cantidad
         from meses m
                  left join public.solicitudes s
                            on s.fecha_creacion >= (m.mes at time zone 'America/Lima')
                                and s.fecha_creacion < ((m.mes + interval '1 month') at time zone 'America/Lima')
         group by m.mes
         order by m.mes
     ),
     recientes as (
         select *
         from public.solicitudes
         order by fecha_creacion desc, numero desc
    limit 5
    )
select jsonb_build_object(
               'solicitudes', (select to_jsonb(r) from resumen_solicitudes r),
               'clientes', (select to_jsonb(c) from resumen_clientes c),
               'actividad', (
                   select coalesce(
                                  jsonb_agg(to_jsonb(a) order by a.periodo), '[]'::jsonb
                          )
                   from actividad a
               ),
               'recientes', (
                   select coalesce(
                                  jsonb_agg(to_jsonb(r) order by r.fecha_creacion desc, r.numero desc),
                                  '[]'::jsonb
                          )
                   from recientes r
               )
       )
into v_resultado;

return v_resultado;
end;
$$;

revoke all on function public.obtener_dashboard()
    from public, anon, authenticated;

grant execute on function public.obtener_dashboard()
to authenticated;

commit;