import "server-only";

import { cache } from "react";
import { z } from "zod";
import { createClient } from "@/app/lib/supabase/server";
import { requireAdmin } from "@/app/lib/auth/requireAdmin";
import { mapSolicitud } from "@/app/lib/mappers/solicitudes.mapper";
import type { DashboardData } from "@/app/types/dashboard.types";

const count = z.number().int().nonnegative();

const solicitudRowSchema = z.object({
    id: z.uuid(),
    numero: z.number().int(),
    cliente_id: z.uuid().nullable(),
    cliente: z.string(),
    correo: z.string(),
    telefono: z.string(),
    tipo: z.string(),
    detalles: z.string(),
    estado: z.enum(["nuevo", "cotizado", "en_desarrollo", "entregado", "cancelado"]),
    monto_cotizado: z.number().nullable(),
    notas_internas: z.string(),
    fecha_creacion: z.string(),
    fecha_actualizacion: z.string(),
});

const dashboardResponseSchema = z.object({
    solicitudes: z.object({
        total: count,
        nuevos: count,
        cotizados: count,
        en_curso: count,
        entregados: count,
        cancelados: count,
        vinculados: count,
        pipeline: z.number().nonnegative(),
    }),
    clientes: z.object({
        total: count,
        activos: count,
        prospectos: count,
        inactivos: count,
    }),
    actividad: z.array(z.object({
        periodo: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
        cantidad: count,
    })),
    recientes: z.array(solicitudRowSchema),
});

export const getDashboardData = cache(async (): Promise<DashboardData> => {
    await requireAdmin();

    const supabase = await createClient();
    const { data, error } = await supabase.rpc("obtener_dashboard");

    if (error) {
        console.error("[dashboard:stats]", error.code);
        throw new Error("No se pudieron consultar las estadísticas.");
    }

    const parsed = dashboardResponseSchema.safeParse(data);

    if (!parsed.success) {
        console.error("[dashboard:validation]", parsed.error.issues);
        throw new Error("El formato de las estadísticas no es válido.");
    }

    const { solicitudes, clientes, actividad, recientes } = parsed.data;

    return {
        solicitudes: {
            total: solicitudes.total,
            nuevos: solicitudes.nuevos,
            cotizados: solicitudes.cotizados,
            enCurso: solicitudes.en_curso,
            entregados: solicitudes.entregados,
            cancelados: solicitudes.cancelados,
            vinculados: solicitudes.vinculados,
            pipeline: solicitudes.pipeline,
        },
        clientes,
        actividad,
        recientes: recientes.map(mapSolicitud),
    };
});

export const getPendingRequests = cache(async (): Promise<number> => {
    await requireAdmin();

    const supabase = await createClient();

    const { count, error } = await supabase.from("solicitudes")
        .select("id", { count: "exact", head: true })
        .eq("estado", "nuevo");

    if (error) {
        console.error("[dashboard:pending]", error.code);
        throw new Error("No se pudo consultar el contador de solicitudes.");
    }

    return count ?? 0;
});