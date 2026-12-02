import type { Pedido } from "./solicitudes.types";

export interface DashboardSolicitudes {
    total: number;
    nuevos: number;
    cotizados: number;
    enCurso: number;
    entregados: number;
    cancelados: number;
    vinculados: number;
    pipeline: number;
}

export interface DashboardClientes {
    total: number;
    activos: number;
    prospectos: number;
    inactivos: number;
}

export interface DashboardActividad {
    periodo: string;
    cantidad: number;
}

export interface DashboardData {
    solicitudes: DashboardSolicitudes;
    clientes: DashboardClientes;
    actividad: DashboardActividad[];
    recientes: Pedido[];
}