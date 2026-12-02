begin;

-- 1. Tipos enumerados

create type public.estado_solicitud as enum (
    'nuevo',
    'cotizado',
    'en_desarrollo',
    'entregado',
    'cancelado'
);

create type public.estado_cliente as enum (
    'prospecto',
    'activo',
    'inactivo'
);

create type public.tipo_documento as enum ('RUC', 'DNI');

create type public.rol_administrador as enum ('owner', 'admin');


-- 2. Administradores

create table public.administradores (
                                        user_id uuid primary key references auth.users(id) on delete cascade,
                                        nombre text not null,
                                        rol public.rol_administrador not null default 'admin',
                                        activo boolean not null default true,
                                        fecha_creacion timestamptz not null default now()
);


-- 3. Catálogo de servicios

create table public.servicios (
                                  id text primary key,
                                  nombre text not null,
                                  descripcion text not null,
                                  color text not null,
                                  activo boolean not null default true,
                                  orden integer not null default 0
);


-- 4. Clientes

create table public.clientes (
                                 id uuid primary key default gen_random_uuid(),
                                 numero bigint generated always as identity unique,
                                 razon_social text not null,
                                 tipo_documento public.tipo_documento not null,
                                 numero_documento text not null,
                                 contacto_nombre text not null,
                                 correo text not null,
                                 telefono text not null,
                                 estado public.estado_cliente not null default 'prospecto',
                                 fecha_registro timestamptz not null default now(),
                                 fecha_actualizacion timestamptz not null default now(),

                                 constraint clientes_documento_unico
                                     unique (tipo_documento, numero_documento),

                                 constraint clientes_documento_valido check (
                                     (tipo_documento = 'RUC' and numero_documento ~ '^[0-9]{11}$')
                                         or
                                     (tipo_documento = 'DNI' and numero_documento ~ '^[0-9]{8}$')
                                     )
);


-- 5. Solicitudes

create table public.solicitudes (
                                    id uuid primary key default gen_random_uuid(),
                                    numero bigint generated always as identity unique,
                                    cliente_id uuid references public.clientes(id) on delete restrict,

                                    cliente text not null,
                                    correo text not null,
                                    telefono text not null,
                                    tipo text not null references public.servicios(id),
                                    detalles text not null,

                                    estado public.estado_solicitud not null default 'nuevo',
                                    monto_cotizado numeric(12, 2),
                                    notas_internas text not null default '',

                                    fecha_creacion timestamptz not null default now(),
                                    fecha_actualizacion timestamptz not null default now(),

                                    constraint solicitud_monto_valido
                                        check (monto_cotizado >= 0),

                                    constraint solicitud_cliente_valido
                                        check (char_length(trim(cliente)) between 1 and 120),

                                    constraint solicitud_correo_valido
                                        check (char_length(trim(correo)) between 1 and 254),

                                    constraint solicitud_telefono_valido
                                        check (char_length(trim(telefono)) between 1 and 30),

                                    constraint solicitud_detalles_validos
                                        check (char_length(trim(detalles)) between 1 and 3000),

                                    constraint solicitud_notas_validas
                                        check (char_length(notas_internas) <= 5000),

                                    constraint solicitud_presupuesto_requerido check (
                                        estado not in ('cotizado', 'en_desarrollo', 'entregado')
                                            or monto_cotizado is not null
                                        )
);


-- 6. Índices

create index solicitudes_estado_idx on public.solicitudes(estado);
create index solicitudes_tipo_idx on public.solicitudes(tipo);
create index solicitudes_cliente_idx on public.solicitudes(cliente_id);
create index solicitudes_fecha_idx on public.solicitudes(fecha_creacion desc);

create index clientes_estado_idx on public.clientes(estado);
create index clientes_correo_idx on public.clientes(lower(correo));


-- 7. Actualización automática de fechas

create function public.actualizar_fecha()
    returns trigger
    language plpgsql
set search_path = ''
as $$
begin
    new.fecha_actualizacion = now();
return new;
end;
$$;

create trigger clientes_actualizar_fecha
    before update on public.clientes
    for each row execute function public.actualizar_fecha();

create trigger solicitudes_actualizar_fecha
    before update on public.solicitudes
    for each row execute function public.actualizar_fecha();


-- 8. Seguridad inicial

alter table public.administradores enable row level security;
alter table public.servicios enable row level security;
alter table public.clientes enable row level security;
alter table public.solicitudes enable row level security;

revoke all on table
    public.administradores,
    public.servicios,
    public.clientes,
    public.solicitudes
    from public, anon, authenticated;


-- 9. Registrar nuestros servicios

insert into public.servicios (id, nombre, descripcion, color, orden)
values
    ('web', 'Desarrollo web', 'Páginas y landing pages', '#4338CA', 1),
    ('sistema', 'Sistemas web', 'Software a medida', '#0369A1', 2),
    ('ecommerce', 'Tiendas online', 'Comercio electrónico', '#C2410C', 3),
    ('biometricos', 'Control de asistencia', 'Tecnología biométrica', '#0F766E', 4),
    ('otro', 'Otros proyectos', 'Soluciones personalizadas', '#64748B', 5);

commit;