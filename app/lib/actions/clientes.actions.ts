"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { createCliente, updateCliente, ClienteDuplicadoError } from "@/app/lib/repositories/clientes.repository";
import { clienteSchema, clienteIdSchema } from "@/app/lib/validations/clientes.schema";
import type { Cliente, ClienteInput } from "@/app/components/admin/clientes/clientes.types";

type SaveClienteResult =
    | { success: true; cliente: Cliente }
    | { success: false; error: string };

export async function saveClienteAction(id: string | null, input: ClienteInput): Promise<SaveClienteResult> {
    await requireAdmin();

    const parsed = clienteSchema.safeParse(input);

    if (!parsed.success) {
        return {
            success: false,
            error: parsed.error.issues[0]?.message ?? "Los datos ingresados no son válidos.",
        };
    }

    if (id !== null && !clienteIdSchema.safeParse(id).success) {
        return { success: false, error: "El identificador del cliente no es válido." };
    }

    try {
        const cliente = id === null
            ? await createCliente(parsed.data)
            : await updateCliente(id, parsed.data);

        revalidatePath("/(admin)", "layout");

        return { success: true, cliente };
    } catch (error) {
        if (error instanceof ClienteDuplicadoError) {
            return { success: false, error: error.message };
        }

        return { success: false, error: "No pudimos guardar el cliente. Inténtalo nuevamente." };
    }
}