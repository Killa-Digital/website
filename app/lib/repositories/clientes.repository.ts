import "server-only";

import { createClient } from "@/app/lib/supabase/server";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { mapCliente, mapClienteInput } from "@/app/lib/mappers/clientes.mapper";
import type { ClienteSchemaInput } from "@/app/lib/validations/clientes.schema";

export class ClienteDuplicadoError extends Error {
    constructor() {
        super("Ya existe un cliente registrado con este documento.");
        this.name = "ClienteDuplicadoError";
    }
}

export async function getClientes() {
    await requireAdmin();

    const supabase = await createClient();

    const { data, error } = await supabase.from("clientes")
        .select("*, solicitudes(count)")
        .order("fecha_registro", { ascending: false })
        .order("numero", { ascending: false });

    if (error) {
        console.error("[clientes:list]", error.code);
        throw new Error("No se pudieron consultar los clientes.");
    }

    return (data ?? []).map(row => ({
        ...mapCliente(row),
        solicitudesCount: row.solicitudes?.[0]?.count ?? 0,
    }));
}

export async function createCliente(input: ClienteSchemaInput) {
    await requireAdmin();

    const supabase = await createClient();

    const { data, error } = await supabase.from("clientes")
        .insert(mapClienteInput(input))
        .select("*")
        .single();

    if (error) {
        if (error.code === "23505") throw new ClienteDuplicadoError();

        console.error("[clientes:create]", error.code);
        throw new Error("No se pudo registrar el cliente.");
    }

    return mapCliente(data);
}

export async function updateCliente(id: string, input: ClienteSchemaInput) {
    await requireAdmin();

    const supabase = await createClient();

    const { data, error } = await supabase.from("clientes")
        .update(mapClienteInput(input))
        .eq("id", id)
        .select("*")
        .single();

    if (error) {
        if (error.code === "23505") throw new ClienteDuplicadoError();

        console.error("[clientes:update]", error.code);
        throw new Error("No se pudo actualizar el cliente.");
    }

    return mapCliente(data);
}