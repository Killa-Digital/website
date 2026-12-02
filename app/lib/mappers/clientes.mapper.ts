import type { Database } from "@/app/types/database.types";
import type { Cliente, ClienteInput } from "@/app/components/admin/clientes/clientes.types";

export type ClienteRow = Database["public"]["Tables"]["clientes"]["Row"];
type ClienteInsert = Database["public"]["Tables"]["clientes"]["Insert"];

export function mapCliente(row: ClienteRow): Cliente {
    return {
        id: row.id,
        codigo: `CLI-${String(row.numero).padStart(3, "0")}`,
        razonSocial: row.razon_social,
        tipoDocumento: row.tipo_documento,
        numeroDocumento: row.numero_documento,
        contactoNombre: row.contacto_nombre,
        correo: row.correo,
        telefono: row.telefono,
        estado: row.estado,
        proyectosCount: 0,
        totalFacturado: 0,
        fechaRegistro: row.fecha_registro,
        solicitudesCount: 0,
    };
}

export function mapClienteInput(input: ClienteInput): ClienteInsert {
    return {
        razon_social: input.razonSocial,
        tipo_documento: input.tipoDocumento,
        numero_documento: input.numeroDocumento,
        contacto_nombre: input.contactoNombre,
        correo: input.correo.toLowerCase(),
        telefono: input.telefono,
        estado: input.estado,
    };
}