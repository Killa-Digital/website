
export const SERVICES = [
    {
        id: "web",
        title: "Desarrollo web",
        description: "Páginas y landing pages",
        color: "#4338CA",
        aliases: ["web", "desarrollo web", "páginas web", "página web"],
    },
    {
        id: "sistema",
        title: "Sistemas web",
        description: "Software a medida",
        color: "#0369A1",
        aliases: ["sistema", "sistemas", "sistemas web", "sistema web"],
    },
    {
        id: "ecommerce",
        title: "Tiendas online",
        description: "Comercio electrónico",
        color: "#C2410C",
        aliases: ["ecommerce", "e-commerce", "tiendas online", "tienda online"],
    },
    {
        id: "biometricos",
        title: "Control de asistencia",
        description: "Tecnología biométrica",
        color: "#0F766E",
        aliases: ["biometricos", "biométricos", "control de asistencia", "asistencia biométrica", "sistema de asistencia"],
    },
    {
        id: "otro",
        title: "Tengo otra idea",
        description: "Encontremos una solución",
        color: "#64748B",
        aliases: ["otro", "otra idea", "tengo otra idea"],
    },
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];

export type EstadoPedido =
    | "nuevo"
    | "cotizado"
    | "en_desarrollo"
    | "entregado"
    | "cancelado";

export interface ContactPayload {
    cliente: string;
    correo: string;
    telefono: string;
    tipo: ServiceId;
    detalles: string;
}

export interface Pedido extends ContactPayload {
    id: string;
    codigo: string;
    clienteId: string | null;
    estado: EstadoPedido;
    montoCotizado: number | null;
    notasInternas: string;
    fechaCreacion: string;
}

export type PedidoUpdate = Pick<Pedido, "estado" | "montoCotizado" | "notasInternas">;

export const ESTADO_CONFIG: Record<EstadoPedido, {
    label: string;
    badgeClass: string;
    dotClass: string;
}> = {
    nuevo: {
        label: "Nuevo",
        badgeClass: "bg-sky-50 text-sky-700 ring-sky-600/20",
        dotClass: "bg-sky-500",
    },
    cotizado: {
        label: "Cotizado",
        badgeClass: "bg-amber-50 text-amber-700 ring-amber-600/20",
        dotClass: "bg-amber-500",
    },
    en_desarrollo: {
        label: "En desarrollo",
        badgeClass: "bg-violet-50 text-violet-700 ring-violet-600/20",
        dotClass: "bg-violet-600",
    },
    entregado: {
        label: "Entregado",
        badgeClass: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
        dotClass: "bg-emerald-500",
    },
    cancelado: {
        label: "Cancelado",
        badgeClass: "bg-slate-100 text-slate-600 ring-slate-500/20",
        dotClass: "bg-slate-400",
    },
};

export const TIPO_LABELS = Object.fromEntries(
    SERVICES.map(service => [service.id, service.title])
) as Record<ServiceId, string>;

export const TIPO_COLORS = Object.fromEntries(
    SERVICES.map(service => [service.id, service.color])
) as Record<ServiceId, string>;
