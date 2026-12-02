"use client";

import { useMemo, useState, useTransition  } from "react";
import { useRouter } from "next/navigation";
import { ESTADO_CONFIG, TIPO_LABELS, type EstadoPedido, type TipoSolucion, type Pedido, type PedidoUpdate } from "./pedidos.types";
import { updateSolicitudAction, vincularClienteAction, crearClienteDesdeSolicitudAction } from "@/app/lib/actions/solicitudes.actions";
import type { ClienteInput } from "../clientes/clientes.types";

export type FiltroEstado = "todos" | EstadoPedido;
export type FiltroServicio = "todos" | TipoSolucion;

export const FILTROS_ESTADO: FiltroEstado[] = [
    "todos",
    ...(Object.keys(ESTADO_CONFIG) as EstadoPedido[]),
];

export const formatMoney = (amount: number) =>
    new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN" }).format(amount);

export const formatDate = (value: string) =>
    new Intl.DateTimeFormat("es-PE", { dateStyle: "medium", timeZone: "America/Lima" }).format(new Date(value));

const normalize = (value: string) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export function usePedidos(initialPedidos: Pedido[]) {
    const router = useRouter();

    const [filtro, setFiltro] = useState<FiltroEstado>("todos");
    const [servicio, setServicio] = useState<FiltroServicio>("todos");
    const [busqueda, setBusqueda] = useState("");
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const pedidos = initialPedidos;
    const [refreshing, startTransition] = useTransition();

    const selectedPedido = pedidos.find(p => p.id === selectedId) ?? null;

    const estadisticas = useMemo(() => {
        const counts = Object.fromEntries(
            Object.keys(ESTADO_CONFIG).map(estado => [
                estado, pedidos.filter(p => p.estado === estado).length,
            ])
        ) as Record<EstadoPedido, number>;

        const montoPipeline = pedidos
            .filter(p => p.estado === "cotizado" || p.estado === "en_desarrollo")
            .reduce((sum, p) => sum + (p.montoCotizado ?? 0), 0);

        return {
            total: pedidos.length,
            nuevos: counts.nuevo,
            activos: counts.en_desarrollo,
            cotizados: counts.cotizado,
            entregados: counts.entregado,
            montoPipeline,
            counts,
        };
    }, [pedidos]);

    const pedidosFiltrados = useMemo(() => {
        const texto = normalize(busqueda);

        return pedidos.filter(pedido => {
            const coincideEstado = filtro === "todos" || pedido.estado === filtro;
            const coincideServicio = servicio === "todos" || pedido.tipo === servicio;

            const contenido = normalize([
                pedido.cliente, pedido.codigo, pedido.correo,
                pedido.telefono, pedido.detalles, TIPO_LABELS[pedido.tipo],
            ].join(" "));

            return coincideEstado && coincideServicio && contenido.includes(texto);
        }).sort((a, b) => b.fechaCreacion.localeCompare(a.fechaCreacion));
    }, [pedidos, filtro, servicio, busqueda]);

    const refreshPedidos = () => {
        startTransition(() => router.refresh());
    };

    const updatePedido = async (id: string, cambios: PedidoUpdate) => {
        const result = await updateSolicitudAction(id, cambios);

        if (!result.success) throw new Error(result.error);

        refreshPedidos();
    };

    const linkCliente = async (solicitudId: string, clienteId: string | null) => {
        const result = await vincularClienteAction(solicitudId, clienteId);

        if (!result.success) throw new Error(result.error);

        refreshPedidos();
    };

    const createLinkedCliente = async (solicitudId: string, input: ClienteInput) => {
        const result = await crearClienteDesdeSolicitudAction(solicitudId, input);

        if (!result.success) throw new Error(result.error);

        refreshPedidos();
    };

    const clearFilters = () => {
        setFiltro("todos");
        setServicio("todos");
        setBusqueda("");
    };

    return {
        pedidos, pedidosFiltrados, estadisticas,
        filtro, setFiltro, servicio, setServicio,
        busqueda, setBusqueda, selectedPedido,
        openPedido: setSelectedId,
        closePedido: () => setSelectedId(null),
        updatePedido, refreshPedidos, clearFilters,
        linkCliente, createLinkedCliente, refreshing,
    };
}