'use client';

import {
  ESTADO_CONFIG,
  TIPO_LABELS,
  TIPO_COLORS,
  SERVICES,
  type Pedido,
  type TipoSolucion,
} from './pedidos.types';
import {
  usePedidos,
  FILTROS_ESTADO,
  formatMoney,
  formatDate,
  type FiltroServicio,
} from './usePedidos';
import { PedidoDetailDrawer } from './PedidoDetailDrawer';
import { useState } from 'react';
import { ClienteFormDrawer } from '../clientes/ClienteFormDrawer';
import type { Cliente } from '../clientes/clientes.types';

const panel = 'rounded-[20px] border border-[#E7E5ED] bg-white';
const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500';

interface PedidosManagerProps {
  initialPedidos: Pedido[];
  clientes: Cliente[];
}

function StatusBadge({ pedido }: { pedido: Pedido }) {
  const config = ESTADO_CONFIG[pedido.estado];

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ring-1 ring-inset ${config.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  );
}

function ServiceBadge({ tipo }: { tipo: TipoSolucion }) {
  const color = TIPO_COLORS[tipo];

  return (
    <span
      className="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
      style={{ color, backgroundColor: `${color}0D` }}
    >
      <span
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      {TIPO_LABELS[tipo]}
    </span>
  );
}

function Customer({ pedido }: { pedido: Pedido }) {
  const initials = pedido.cliente
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xs font-bold text-violet-700">
        {initials}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-[#211B35]">
          {pedido.cliente}
        </p>
        <p className="mt-1 truncate text-xs text-[#787187]">{pedido.correo}</p>
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  description,
  color,
}: {
  label: string;
  value: string | number;
  description: string;
  color: string;
}) {
  return (
    <div className={`${panel} min-w-0 p-5 sm:p-6`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-[#787187]">{label}</p>
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${color}`} />
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight break-words text-[#211B35] tabular-nums">
        {value}
      </p>
      <p className="mt-2 text-xs text-[#787187]">{description}</p>
    </div>
  );
}

function ManageButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-600 hover:text-white ${focus}`}
    >
      Gestionar
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-4 w-4"
      >
        <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-7 w-7"
        >
          <path d="M4 4h16l2 10v6H2v-6L4 4Z" strokeLinejoin="round" />
          <path d="M2 14h6l2 3h4l2-3h6" strokeLinejoin="round" />
        </svg>
      </span>
      <h3 className="mt-4 text-base font-bold">No encontramos solicitudes</h3>
      <p className="mt-2 text-sm text-[#787187]">
        Prueba con otra búsqueda o modifica los filtros.
      </p>
      <button
        type="button"
        onClick={onReset}
        className={`mt-5 cursor-pointer rounded-full bg-violet-50 px-5 py-2.5 text-xs font-semibold text-violet-700 hover:bg-violet-100 ${focus}`}
      >
        Limpiar filtros
      </button>
    </div>
  );
}

export function PedidosManager({
  initialPedidos,
  clientes,
}: PedidosManagerProps) {
  const {
    pedidosFiltrados,
    estadisticas,
    filtro,
    setFiltro,
    servicio,
    setServicio,
    busqueda,
    setBusqueda,
    selectedPedido,
    openPedido,
    closePedido,
    updatePedido,
    refreshPedidos,
    clearFilters,
    linkCliente,
    createLinkedCliente,
    refreshing,
  } = usePedidos(initialPedidos);

  const [creatingCliente, setCreatingCliente] = useState(false);

  const clientesById = new Map(
    clientes.map((cliente) => [cliente.id, cliente])
  );

  return (
    <div className="min-w-0 space-y-6 text-[#211B35]">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-violet-700 uppercase">
            Gestión comercial
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Solicitudes de proyectos
          </h1>
          <p className="mt-2 text-sm text-[#787187]">
            Gestiona los requerimientos, cotizaciones y oportunidades de tus
            clientes.
          </p>

          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Datos de Supabase
          </span>
        </div>

        <button
          type="button"
          onClick={refreshPedidos}
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#E7E5ED] bg-white px-4 py-2.5 text-xs font-semibold text-[#787187] transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M20 7v5h-5M4 17v-5h5M6.1 7a7 7 0 0 1 11.6-1L20 9M4 15l2.3 3A7 7 0 0 0 18 17" />
          </svg>
          Actualizar
        </button>
      </header>

      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard
          label="Por cotizar"
          value={estadisticas.nuevos}
          description="Solicitudes pendientes de evaluación"
          color="bg-sky-500"
        />
        <MetricCard
          label="En desarrollo"
          value={estadisticas.activos}
          description="Proyectos actualmente activos"
          color="bg-violet-600"
        />
        <MetricCard
          label="Pipeline activo"
          value={formatMoney(estadisticas.montoPipeline)}
          description="Cotizaciones y proyectos en curso"
          color="bg-emerald-500"
        />
      </div>

      <section className={`${panel} overflow-hidden`}>
        <div className="space-y-4 border-b border-[#E7E5ED] p-4 sm:p-6">
          <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
            <div>
              <h2 className="text-lg font-bold">Todas las solicitudes</h2>
              <p className="mt-1 text-xs text-[#787187]" aria-live="polite">
                {pedidosFiltrados.length} de {estadisticas.total} solicitudes
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative min-w-0 flex-1 xl:w-72">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                >
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m16 16 4 4" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  aria-label="Buscar solicitudes"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar solicitudes..."
                  className="w-full rounded-xl border border-[#E7E5ED] bg-[#F8F7FB] py-2.5 pr-3 pl-9 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                />
              </div>

              <select
                aria-label="Filtrar por servicio"
                value={servicio}
                onChange={(e) => setServicio(e.target.value as FiltroServicio)}
                className="rounded-xl border border-[#E7E5ED] bg-white px-3 py-2.5 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              >
                <option value="todos">Todos los servicios</option>
                {SERVICES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filtrar por estado"
            className="flex flex-wrap gap-2"
          >
            {FILTROS_ESTADO.map((key) => {
              const active = filtro === key;
              const count =
                key === 'todos' ? estadisticas.total : estadisticas.counts[key];
              const label =
                key === 'todos' ? 'Todas' : ESTADO_CONFIG[key].label;

              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFiltro(key)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${focus} ${active ? 'bg-violet-600 text-white' : 'bg-[#F5F5FA] text-[#787187] hover:bg-violet-50 hover:text-violet-700'}`}
                >
                  {label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${active ? 'bg-white/20' : 'bg-white'}`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {pedidosFiltrados.length === 0 ? (
          <EmptyState onReset={clearFilters} />
        ) : (
          <>
            {/* Tabla para escritorio */}
            <div className="hidden overflow-x-auto xl:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#F8F7FB] text-xs font-semibold text-[#787187]">
                  <tr>
                    {[
                      'Código',
                      'Cliente',
                      'Servicio',
                      'Estado',
                      'Presupuesto',
                      'Acción',
                    ].map((title) => (
                      <th
                        key={title}
                        scope="col"
                        className={`px-5 py-4 whitespace-nowrap ${title === 'Acción' ? 'text-right' : ''}`}
                      >
                        {title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEDF4]">
                  {pedidosFiltrados.map((pedido) => (
                    <tr
                      key={pedido.id}
                      className="transition-colors hover:bg-[#FAF9FD]"
                    >
                      <td className="px-5 py-5 text-xs font-semibold whitespace-nowrap text-[#787187] tabular-nums">
                        {pedido.codigo}
                      </td>
                      <td className="max-w-[260px] px-5 py-5">
                        <Customer pedido={pedido} />
                        {pedido.clienteId && (
                          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-700">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              className="h-3 w-3"
                            >
                              <path
                                d="m10 13 4-4m-6 6-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0"
                                transform="translate(2 2)"
                              />
                              <path
                                d="m16 8 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0"
                                transform="translate(-2 -2)"
                              />
                            </svg>
                            {clientesById.get(pedido.clienteId)?.codigo ??
                              'Vinculado'}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-5">
                        <ServiceBadge tipo={pedido.tipo} />
                      </td>
                      <td className="px-5 py-5">
                        <StatusBadge pedido={pedido} />
                      </td>
                      <td className="px-5 py-5 text-xs font-semibold whitespace-nowrap tabular-nums">
                        {pedido.montoCotizado !== null ? (
                          formatMoney(pedido.montoCotizado)
                        ) : (
                          <span className="font-normal text-[#787187]">
                            Por cotizar
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-5 text-right">
                        <ManageButton onClick={() => openPedido(pedido.id)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-[#EFEDF4] xl:hidden">
              {pedidosFiltrados.map((pedido) => (
                <article key={pedido.id} className="space-y-4 p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#787187]">
                      {pedido.codigo} · {formatDate(pedido.fechaCreacion)}
                    </span>
                    <StatusBadge pedido={pedido} />
                  </div>

                  <Customer pedido={pedido} />
                  <ServiceBadge tipo={pedido.tipo} />

                  <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[#EFEDF4] pt-3">
                    <div>
                      <p className="text-[11px] text-[#787187]">Presupuesto</p>
                      <p className="mt-1 text-sm font-semibold tabular-nums">
                        {pedido.montoCotizado !== null
                          ? formatMoney(pedido.montoCotizado)
                          : 'Por cotizar'}
                      </p>
                    </div>
                    <ManageButton onClick={() => openPedido(pedido.id)} />
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        <footer className="border-t border-[#E7E5ED] px-5 py-4 text-xs text-[#787187]">
          Mostrando {pedidosFiltrados.length} de {estadisticas.total}{' '}
          solicitudes registradas
        </footer>
      </section>

      {selectedPedido && !creatingCliente && (
        <PedidoDetailDrawer
          key={selectedPedido.id}
          pedido={selectedPedido}
          clientes={clientes}
          onClose={closePedido}
          onSave={(cambios) => updatePedido(selectedPedido.id, cambios)}
          onLinkCliente={(clienteId) =>
            linkCliente(selectedPedido.id, clienteId)
          }
          onCreateCliente={() => setCreatingCliente(true)}
        />
      )}

      {selectedPedido && creatingCliente && (
        <ClienteFormDrawer
          key={`cliente-${selectedPedido.id}`}
          clienteToEdit={null}
          initialValues={{
            razonSocial: selectedPedido.cliente,
            correo: selectedPedido.correo,
            telefono: selectedPedido.telefono,
            estado: 'prospecto',
          }}
          onClose={() => setCreatingCliente(false)}
          onSave={async (input) => {
            await createLinkedCliente(selectedPedido.id, input);
          }}
        />
      )}
    </div>
  );
}
