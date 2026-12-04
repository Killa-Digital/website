import type { Database } from "@/app/types/database.types";
import type { Actividad } from "@/app/types/actividad.types";
import { z } from "zod";

type ActividadRow = Database["public"]["Tables"]["actividad_auditoria"]["Row"];

const valorSchema = z.union([z.string(), z.number(), z.boolean(), z.null()]);

const cambiosSchema = z.record(
    z.string(),
    z.union([
        valorSchema,
        z.object({
            anterior: valorSchema,
            nuevo: valorSchema,
        }),
    ])
);

const entidadSchema = z.enum(["solicitudes", "clientes", "administradores"]);
const accionSchema = z.enum(["creacion", "actualizacion", "eliminacion"]);
const origenSchema = z.enum(["administrador", "formulario_publico", "sistema"]);

export function mapActividad(row: ActividadRow): Actividad {
    return {
        id: String(row.id),
        administradorId: row.administrador_id,
        administradorNombre: row.administrador_nombre,
        origen: origenSchema.parse(row.origen),
        entidad: entidadSchema.parse(row.entidad),
        entidadId: row.entidad_id,
        accion: accionSchema.parse(row.accion),
        camposModificados: row.campos_modificados,
        cambios: cambiosSchema.parse(row.cambios),
        fechaCreacion: row.fecha_creacion,
    };
}