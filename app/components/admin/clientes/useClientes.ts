'use client';

import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { saveClienteAction } from '@/app/lib/actions/clientes.actions';
import type { Cliente, ClienteInput, EstadoCliente } from './clientes.types';

export type FiltroCliente = 'todos' | EstadoCliente;

export const FILTROS: FiltroCliente[] = [
  'todos',
  'activo',
  'prospecto',
  'inactivo',
];

export const formatMoney = (value: number) =>
  new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(
    value
  );

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'medium',
    timeZone: 'America/Lima',
  }).format(new Date(value));

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

export function useClientes(initialClientes: Cliente[]) {
  const router = useRouter();
  const [refreshing, startTransition] = useTransition();
  const [filtro, setFiltro] = useState<FiltroCliente>('todos');
  const [busqueda, setBusqueda] = useState('');
  const [drawer, setDrawer] = useState<{ cliente: Cliente | null } | null>(
    null
  );

  const clientes = initialClientes;

  const stats = useMemo(
    () => ({
      total: clientes.length,
      activo: clientes.filter((c) => c.estado === 'activo').length,
      prospecto: clientes.filter((c) => c.estado === 'prospecto').length,
      inactivo: clientes.filter((c) => c.estado === 'inactivo').length,
      facturado: clientes.reduce((sum, c) => sum + c.totalFacturado, 0),
    }),
    [clientes]
  );

  const filtered = useMemo(() => {
    const texto = normalize(busqueda);

    return clientes
      .filter((c) => {
        const coincideEstado = filtro === 'todos' || c.estado === filtro;
        const contenido = normalize(
          [
            c.codigo,
            c.razonSocial,
            c.numeroDocumento,
            c.contactoNombre,
            c.correo,
            c.telefono,
          ].join(' ')
        );

        return coincideEstado && contenido.includes(texto);
      })
      .sort(
        (a, b) =>
          Date.parse(b.fechaRegistro) - Date.parse(a.fechaRegistro) ||
          b.codigo.localeCompare(a.codigo)
      );
  }, [clientes, filtro, busqueda]);

  const save = async (input: ClienteInput, id: string | null) => {
    const result = await saveClienteAction(id, input);

    if (!result.success) {
      throw new Error(result.error);
    }

    startTransition(() => router.refresh());
  };

  const refreshClientes = () => {
    startTransition(() => router.refresh());
  };

  const openNew = () => setDrawer({ cliente: null });
  const openEdit = (cliente: Cliente) => setDrawer({ cliente });
  const close = () => setDrawer(null);

  const reset = () => {
    setFiltro('todos');
    setBusqueda('');
  };

  return {
    clientes,
    filtered,
    stats,
    filtro,
    setFiltro,
    busqueda,
    setBusqueda,
    drawer,
    save,
    openNew,
    openEdit,
    close,
    reset,
    refreshClientes,
    refreshing,
  };
}
