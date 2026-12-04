import "server-only";

import { createAdminClient } from "@/app/lib/supabase/admin";
import type { CreateSolicitudInput } from "@/app/lib/validations/solicitudes.schema";
import { createClient } from "@/app/lib/supabase/server";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { mapSolicitud } from "@/app/lib/mappers/solicitudes.mapper";
import type { UpdateSolicitudInput } from "@/app/lib/validations/solicitudes.schema";
import type { ClienteSchemaInput } from "@/app/lib/validations/clientes.schema";
import { ClienteDuplicadoError } from "@/app/lib/repositories/clientes.repository";

export class ServicioNoDisponibleError extends Error {
    constructor() {
        super("El servicio seleccionado no está disponible.");
        this.name = "ServicioNoDisponibleError";
    }
}

export async function createSolicitud(input: CreateSolicitudInput) {
    const supabase = createAdminClient();

    const { data: servicio, error: servicioError } = await supabase
        .from("servicios")
        .select("id, activo")
        .eq("id", input.tipo)
        .maybeSingle();

    if (servicioError) {
        console.error("[solicitudes:servicio]", {
            code: servicioError.code,
            message: servicioError.message,
            details: servicioError.details,
            hint: servicioError.hint,
        });

        throw new Error("No se pudo consultar el servicio.");
    }

    if (!servicio?.activo) {
        throw new ServicioNoDisponibleError();
    }

    const { error } = await supabase.from("solicitudes").insert({
        cliente: input.cliente,
        correo: input.correo.toLowerCase(),
        telefono: input.telefono,
        tipo: input.tipo,
        detalles: input.detalles,
    });

    if (error) {
        console.error("[solicitudes:insert]", {
            code: error.code,
            message: error.message,
            details: error.details,
            hint: error.hint,
        });

        throw new Error("No se pudo registrar la solicitud.");
    }
}

export async function getSolicitudes() {
    await requireAdmin();

    const supabase = await createClient();

    const { data, error } = await supabase
        .from("solicitudes")
        .select("*")
        .order("fecha_creacion", { ascending: false })
        .order("numero", { ascending: false });

    if (error) {
        console.error("[solicitudes:list]", error.code);
        throw new Error("No se pudieron consultar las solicitudes.");
    }

    return (data ?? []).map(mapSolicitud);
}

export async function updateSolicitud(id: string, input: UpdateSolicitudInput) {
    await requireAdmin();

    const supabase = await createClient();

    const { data, error } = await supabase
        .from("solicitudes")
        .update({
            estado: input.estado,
            monto_cotizado: input.montoCotizado,
            notas_internas: input.notasInternas,
        })
        .eq("id", id)
        .select("*")
        .single();

    if (error) {
        console.error("[solicitudes:update]", error.code);
        throw new Error("No se pudo actualizar la solicitud.");
    }

    return mapSolicitud(data);
}

export async function vincularCliente(solicitudId: string, clienteId: string | null) {
    await requireAdmin();

    const supabase = await createClient();

    if (clienteId !== null) {
        const { data: cliente, error } = await supabase.from("clientes")
            .select("id")
            .eq("id", clienteId)
            .maybeSingle();

        if (error || !cliente) {
            throw new Error("No se encontró el cliente seleccionado.");
        }
    }

    const { data, error } = await supabase.from("solicitudes")
        .update({ cliente_id: clienteId })
        .eq("id", solicitudId)
        .select("*")
        .single();

    if (error) {
        console.error("[solicitudes:vincular]", error.code);
        throw new Error("No se pudo actualizar el cliente asociado.");
    }

    return mapSolicitud(data);
}

export async function crearClienteDesdeSolicitud(solicitudId: string, input: ClienteSchemaInput) {
    await requireAdmin();

    const supabase = await createClient();

    const { error } = await supabase.rpc("crear_cliente_desde_solicitud", {
        p_solicitud_id: solicitudId,
        p_razon_social: input.razonSocial,
        p_tipo_documento: input.tipoDocumento,
        p_numero_documento: input.numeroDocumento,
        p_contacto_nombre: input.contactoNombre,
        p_correo: input.correo.toLowerCase(),
        p_telefono: input.telefono,
        p_estado: input.estado,
    });

    if (error) {
        if (error.code === "23505") throw new ClienteDuplicadoError();

        console.error("[solicitudes:crear-cliente]", error.code);
        throw new Error("No se pudo crear y vincular el cliente. Comprueba que la solicitud no esté vinculada.");
    }

    const { data, error: readError } = await supabase.from("solicitudes")
        .select("*")
        .eq("id", solicitudId)
        .single();

    if (readError) {
        throw new Error("El cliente fue registrado, pero no se pudo actualizar la vista. Recarga las solicitudes.");
    }

    return mapSolicitud(data);
}