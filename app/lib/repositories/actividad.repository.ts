import "server-only";

import { z } from "zod";
import { createClient } from "@/app/lib/supabase/server";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { mapActividad } from "@/app/lib/mappers/actividad.mapper";
import type { ActividadFilters, ActividadResult } from "@/app/types/actividad.types";

const PAGE_SIZE = 20;

const dateSchema = z.iso.date().refine(value => value >= "2000-01-01" && value <= "2100-12-31");

const filtersSchema = z.object({
    entidad: z.enum(["solicitudes", "clientes", "administradores", ""]).catch(""),
    accion: z.enum(["creacion", "actualizacion", "eliminacion", ""]).catch(""),
    origen: z.enum(["administrador", "formulario_publico", "sistema", ""]).catch(""),
    administradorId: z.union([z.uuid(), z.literal("")]).catch(""),
    desde: z.union([dateSchema, z.literal("")]).catch(""),
    hasta: z.union([dateSchema, z.literal("")]).catch(""),
    page: z.coerce.number().int().min(1).max(10000).catch(1),
});

export function parseActividadFilters(input: unknown): ActividadFilters {
    const parsed = filtersSchema.parse(input);

    if (parsed.desde && parsed.hasta && parsed.desde > parsed.hasta) {
        return { ...parsed, desde: "", hasta: "" };
    }

    return parsed;
}

export async function getActividad(filters: ActividadFilters): Promise<ActividadResult> {
    await requireAdmin();

    const supabase = await createClient();
    const from = (filters.page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;

    let query = supabase
        .from("actividad_auditoria")
        .select("*", { count: "exact" });

    if (filters.entidad) query = query.eq("entidad", filters.entidad);
    if (filters.accion) query = query.eq("accion", filters.accion);
    if (filters.origen) query = query.eq("origen", filters.origen);
    if (filters.administradorId) query = query.eq("administrador_id", filters.administradorId);
    if (filters.desde) query = query.gte("fecha_creacion", `${filters.desde}T00:00:00-05:00`);

    if (filters.hasta) {
        const nextDay = new Date(`${filters.hasta}T00:00:00-05:00`);
        nextDay.setUTCDate(nextDay.getUTCDate() + 1);
        query = query.lt("fecha_creacion", nextDay.toISOString());
    }

    const { data, error, count } = await query
        .order("fecha_creacion", { ascending: false })
        .order("id", { ascending: false })
        .range(from, to);

    if (error) {
        console.error("[actividad:listar]", error.code);
        throw new Error("No se pudo consultar el historial de actividad.");
    }

    const total = count ?? 0;

    return {
        items: (data ?? []).map(mapActividad),
        total,
        page: filters.page,
        pageSize: PAGE_SIZE,
        totalPages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    };
}

export async function getActividadAdministradores() {
    await requireAdmin();

    const supabase = await createClient();

    const { data, error } = await supabase
        .from("actividad_auditoria")
        .select("administrador_id, administrador_nombre")
        .not("administrador_id", "is", null)
        .order("id", { ascending: false })
        .limit(1000);

    if (error) {
        console.error("[actividad:administradores]", error.code);
        throw new Error("No se pudieron consultar los responsables.");
    }

    const administradores = new Map<string, string>();

    for (const row of data ?? []) {
        if (row.administrador_id && row.administrador_nombre && !administradores.has(row.administrador_id)) {
            administradores.set(row.administrador_id, row.administrador_nombre);
        }
    }

    return Array.from(administradores, ([id, nombre]) => ({ id, nombre }))
        .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}