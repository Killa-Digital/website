begin;

-- Restringir la ejecución de funciones internas
revoke execute on function public.rls_auto_enable()
    from public, anon, authenticated, service_role;

revoke execute on function public.actualizar_fecha()
    from public, anon, authenticated, service_role;

-- Eliminar permisos generales sobre clientes
revoke insert, update on table public.clientes
    from public, anon, authenticated;

-- Eliminar posibles permisos individuales innecesarios
revoke insert (id, numero, fecha_registro, fecha_actualizacion),
    update (id, numero, fecha_registro, fecha_actualizacion)
    on table public.clientes
    from public, anon, authenticated;

-- Autorizar únicamente los campos comerciales
grant insert (
              razon_social,
              tipo_documento,
              numero_documento,
              contacto_nombre,
              correo,
              telefono,
              estado
    ) on public.clientes to authenticated;

grant update (
              razon_social,
              tipo_documento,
              numero_documento,
              contacto_nombre,
              correo,
              telefono,
              estado
    ) on public.clientes to authenticated;

-- Eliminar permisos destructivos innecesarios
revoke truncate on table
    public.administradores,
    public.clientes,
    public.servicios,
    public.solicitudes
    from public, anon, authenticated, service_role;

commit;