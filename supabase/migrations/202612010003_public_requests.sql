begin;

grant usage on schema public to service_role;

grant insert on public.solicitudes to service_role;

grant select (id, activo) on public.servicios to service_role;

grant usage on sequence public.solicitudes_numero_seq to service_role;

commit;