"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { updateSolicitud } from "@/app/lib/repositories/solicitudes.repository";
import { solicitudIdSchema, updateSolicitudSchema } from "@/app/lib/validations/solicitudes.schema";
import type { Pedido, PedidoUpdate } from "@/app/types/solicitudes.types";
import { vincularCliente, crearClienteDesdeSolicitud } from "@/app/lib/repositories/solicitudes.repository";
import { clienteSchema, clienteIdSchema } from "@/app/lib/validations/clientes.schema";
import { ClienteDuplicadoError } from "@/app/lib/repositories/clientes.repository";
import type { ClienteInput } from "@/app/components/admin/clientes/clientes.types";

type UpdateSolicitudResult =
    | { success: true; pedido: Pedido }
    | { success: false; error: string };

export async function updateSolicitudAction(id: string, cambios: PedidoUpdate): Promise<UpdateSolicitudResult> {
    await requireAdmin();

    const parsedId = solicitudIdSchema.safeParse(id);
    const parsedData = updateSolicitudSchema.safeParse(cambios);

    if (!parsedId.success) {
        return { success: false, error: "El identificador de la solicitud no es válido." };
    }

    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error.issues[0]?.message ?? "Los datos ingresados no son válidos.",
        };
    }

    try {
        const pedido = await updateSolicitud(parsedId.data, parsedData.data);

        revalidatePath("/(admin)", "layout");

        return { success: true, pedido };
    } catch {
        return { success: false, error: "No se pudieron guardar los cambios. Inténtalo nuevamente." };
    }
}

function revalidateCommercialPages() {
    revalidatePath("/(admin)", "layout");
}

export async function vincularClienteAction(solicitudId: string, clienteId: string | null): Promise<UpdateSolicitudResult> {
    await requireAdmin();

    if (!solicitudIdSchema.safeParse(solicitudId).success) {
        return { success: false, error: "La solicitud no es válida." };
    }

    if (clienteId !== null && !clienteIdSchema.safeParse(clienteId).success) {
        return { success: false, error: "El cliente seleccionado no es válido." };
    }

    try {
        const pedido = await vincularCliente(solicitudId, clienteId);

        revalidateCommercialPages();

        return { success: true, pedido };
    } catch {
        return { success: false, error: "No pudimos actualizar la vinculación. Inténtalo nuevamente." };
    }
}

export async function crearClienteDesdeSolicitudAction(solicitudId: string, input: ClienteInput): Promise<UpdateSolicitudResult> {
    await requireAdmin();

    if (!solicitudIdSchema.safeParse(solicitudId).success) {
        return { success: false, error: "La solicitud no es válida." };
    }

    const parsed = clienteSchema.safeParse(input);

    if (!parsed.success) {
        return {
            success: false,
            error: parsed.error.issues[0]?.message ?? "Los datos ingresados no son válidos.",
        };
    }

    try {
        const pedido = await crearClienteDesdeSolicitud(solicitudId, parsed.data);

        revalidateCommercialPages();

        return { success: true, pedido };
    } catch (error) {
        if (error instanceof ClienteDuplicadoError) {
            return { success: false, error: "Ya existe un cliente con este documento. Utiliza la opción de vincular un cliente existente." };
        }

        return { success: false, error: "No pudimos completar el registro. Actualiza las solicitudes antes de intentarlo nuevamente." };
    }
}