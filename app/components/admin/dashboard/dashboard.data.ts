import { ESTADO_CONFIG, type EstadoPedido } from "@/app/types/solicitudes.types";
import type { DashboardSolicitudes } from "@/app/types/dashboard.types";

export const formatMoney = (value: number) =>
    new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(value);

export const formatDate = (value: string) =>
    new Intl.DateTimeFormat("es-PE", { dateStyle: "medium", timeZone: "America/Lima" }).format(new Date(value));

export const formatMonth = (periodo: string) => {
    const date = new Date(`${periodo}-01T12:00:00Z`);
    const label = new Intl.DateTimeFormat("es-PE", { month: "short", timeZone: "America/Lima" }).format(date).replace(".", "");

    return label.charAt(0).toUpperCase() + label.slice(1);
};

export function getStatusDistribution(stats: DashboardSolicitudes) {
    const counts: Record<EstadoPedido, number> = {
        nuevo: stats.nuevos,
        cotizado: stats.cotizados,
        en_desarrollo: stats.enCurso,
        entregado: stats.entregados,
        cancelado: stats.cancelados,
    };

    return (Object.keys(ESTADO_CONFIG) as EstadoPedido[]).map(key => ({
        key,
        ...ESTADO_CONFIG[key],
        count: counts[key],
        percentage: stats.total ? counts[key] / stats.total * 100 : 0,
    }));
}