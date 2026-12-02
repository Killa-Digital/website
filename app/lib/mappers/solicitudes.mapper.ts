import { SERVICES, type Pedido, type ServiceId } from "@/app/types/solicitudes.types";
import type { Database } from "@/app/types/database.types";

export type SolicitudRow = Database["public"]["Tables"]["solicitudes"]["Row"];

function isServiceId(value: string): value is ServiceId {
    return SERVICES.some(service => service.id === value);
}

export function mapSolicitud(row: SolicitudRow): Pedido {
    return {
        id: row.id,
        codigo: `PED-${String(row.numero).padStart(3, "0")}`,
        clienteId: row.cliente_id,
        cliente: row.cliente,
        correo: row.correo,
        telefono: row.telefono,
        tipo: isServiceId(row.tipo) ? row.tipo : "otro",
        detalles: row.detalles,
        estado: row.estado,
        montoCotizado: row.monto_cotizado,
        notasInternas: row.notas_internas,
        fechaCreacion: row.fecha_creacion,
    };
}