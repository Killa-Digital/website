export type TipoDocumento = "RUC" | "DNI";
export type EstadoCliente = "activo" | "prospecto" | "inactivo";

export interface Cliente {
    id: string;
    codigo: string;
    razonSocial: string;
    tipoDocumento: TipoDocumento;
    numeroDocumento: string;
    contactoNombre: string;
    correo: string;
    telefono: string;
    estado: EstadoCliente;
    proyectosCount: number;
    totalFacturado: number;
    fechaRegistro: string;
    solicitudesCount: number;
}

export const ESTADO_CLIENTE_CONFIG: Record<
    EstadoCliente,
    { label: string; badgeClass: string; dotClass: string }
> = {
    activo: {
        label: "Activo",
        badgeClass: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
        dotClass: "bg-emerald-500",
    },
    prospecto: {
        label: "Prospecto",
        badgeClass: "bg-amber-50 text-amber-700 ring-amber-600/20",
        dotClass: "bg-amber-500",
    },
    inactivo: {
        label: "Inactivo",
        badgeClass: "bg-slate-100 text-slate-600 ring-slate-500/20",
        dotClass: "bg-slate-400",
    },
};

export type ClienteInput = Pick<Cliente,
    "razonSocial" | "tipoDocumento" | "numeroDocumento" |
    "contactoNombre" | "correo" | "telefono" | "estado"
>;