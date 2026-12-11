'use client';

import { ESTADO_CLIENTE_CONFIG, type Cliente } from './clientes.types';
import { useClientes, FILTROS, formatMoney } from './useClientes';
import { ClienteFormDrawer } from './ClienteFormDrawer';

const panel = 'rounded-[20px] border border-[#E7E5ED] bg-white';
const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500';

function StatusBadge({ cliente }: { cliente: Cliente }) {
  const config = ESTADO_CLIENTE_CONFIG[cliente.estado];
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ring-1 ring-inset ${config.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  );
}

function Customer({ cliente }: { cliente: Cliente }) {
  const initials = cliente.razonSocial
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
        <p className="text-sm font-semibold break-words">
          {cliente.razonSocial}
        </p>
        <p className="mt-1 text-xs text-[#787187]">{cliente.codigo}</p>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  color,
}: {
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className={`${panel} min-w-0 p-5`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-[#787187]">{label}</p>
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${color}`} />
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight break-words tabular-nums sm:text-3xl">
        {value}
      </p>
    </div>
  );
}

function EditButton({
  cliente,
  onClick,
}: {
  cliente: Cliente;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`Editar ${cliente.razonSocial}`}
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-xl bg-violet-50 px-3.5 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-600 hover:text-white ${focus}`}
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
        <path d="m15 5 4 4M4 20l4-1 12-12a2.8 2.8 0 0 0-4-4L4 15z" />
      </svg>
      Editar
    </button>
  );
}

export function ClientesManager({
  initialClientes,
}: {
  initialClientes: Cliente[];
}) {
  const {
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
  } = useClientes(initialClientes);
  return (
    <div className="min-w-0 space-y-6 text-[#211B35]">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-violet-700 uppercase">
            Gestión comercial
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Directorio de clientes
          </h1>
          <p className="mt-2 text-sm text-[#787187]">
            Gestiona tus relaciones comerciales y datos de contacto.
          </p>

          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Datos de Supabase
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={refreshClientes}
            disabled={refreshing}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E7E5ED] bg-white px-4 py-3 text-xs font-semibold text-[#787187] hover:bg-violet-50 hover:text-violet-700 disabled:cursor-wait disabled:opacity-60"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`h-4 w-4 ${refreshing ? 'animate-spin motion-reduce:animate-none' : ''}`}
            >
              <path d="M20 7v5h-5M4 17v-5h5M6.1 7a7 7 0 0 1 11.6-1L20 9M4 15l2.3 3A7 7 0 0 0 18 17" />
            </svg>
            {refreshing ? 'Actualizando...' : 'Actualizar'}
          </button>

          <button
            type="button"
            onClick={openNew}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700 ${focus}`}
          >
            <span aria-hidden="true" className="text-lg leading-none">
              +
            </span>
            Nuevo cliente
          </button>
        </div>
      </header>
      <div className="grid gap-3 min-[380px]:grid-cols-2 xl:grid-cols-4">
        <Metric
          label="Total de clientes"
          value={stats.total}
          color="bg-violet-600"
        />
        <Metric
          label="Clientes activos"
          value={stats.activo}
          color="bg-emerald-500"
        />
        <Metric
          label="Prospectos"
          value={stats.prospecto}
          color="bg-amber-500"
        />
        <Metric
          label="Clientes inactivos"
          value={stats.inactivo}
          color="bg-slate-400"
        />
      </div>
      <section className={`${panel} overflow-hidden`}>
        <div className="space-y-4 border-b border-[#E7E5ED] p-4 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-lg font-bold">Todos los clientes</h2>
              <p aria-live="polite" className="mt-1 text-xs text-[#787187]">
                {filtered.length} de {stats.total} clientes registrados
              </p>
            </div>
            <div className="relative w-full lg:max-w-sm">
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
                aria-label="Buscar clientes"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar cliente, RUC/DNI o contacto..."
                className="w-full rounded-xl border border-[#E7E5ED] bg-[#F8F7FB] py-2.5 pr-3 pl-9 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
            </div>
          </div>
          <div
            role="group"
            aria-label="Filtrar clientes por estado"
            className="flex flex-wrap gap-2"
          >
            {FILTROS.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={filtro === key}
                onClick={() => setFiltro(key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold ${focus} ${filtro === key ? 'bg-violet-600 text-white' : 'bg-[#F5F5FA] text-[#787187] hover:bg-violet-50'}`}
              >
                {key === 'todos' ? 'Todos' : ESTADO_CLIENTE_CONFIG[key].label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${filtro === key ? 'bg-white/20' : 'bg-white'}`}
                >
                  {key === 'todos' ? stats.total : stats[key]}
                </span>
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <h3 className="font-bold">No se encontraron clientes</h3>
            <p className="mt-2 text-sm text-[#787187]">
              {stats.total
                ? 'Prueba con otros filtros.'
                : 'Registra tu primer cliente.'}
            </p>
            <button
              type="button"
              onClick={stats.total ? reset : openNew}
              className={`mt-5 rounded-full bg-violet-50 px-5 py-2.5 text-xs font-semibold text-violet-700 ${focus}`}
            >
              {stats.total ? 'Limpiar filtros' : 'Nuevo cliente'}
            </button>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto xl:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#F8F7FB] text-xs text-[#787187]">
                  <tr>
                    {[
                      'Empresa / Cliente',
                      'Documento',
                      'Contacto',
                      'Estado',
                      'Proyectos',
                      'Facturado',
                      'Acción',
                    ].map((label) => (
                      <th
                        key={label}
                        scope="col"
                        className={`px-4 py-4 font-semibold whitespace-nowrap`}
                      >
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEDF4]">
                  {filtered.map((cliente) => (
                    <tr key={cliente.id} className="hover:bg-[#FAF9FD]">
                      <td className="min-w-[180px] px-4 py-5">
                        <Customer cliente={cliente} />
                      </td>
                      <td className="px-4 py-5 text-xs whitespace-nowrap tabular-nums">
                        <span className="text-[#787187]">
                          {cliente.tipoDocumento}{' '}
                        </span>
                        {cliente.numeroDocumento}
                      </td>
                      <td className="min-w-[150px] px-4 py-5">
                        <p className="text-xs font-medium">
                          {cliente.contactoNombre}
                        </p>
                        <p className="mt-1 text-xs break-all text-[#787187]">
                          {cliente.correo}
                        </p>
                        <p className="mt-1 text-xs text-[#787187]">
                          {cliente.telefono}
                        </p>
                      </td>
                      <td className="px-5 py-5 text-sm font-semibold tabular-nums">
                        {cliente.estado}
                      </td>
                      <td className="px-4 py-5 text-xs font-semibold whitespace-nowrap tabular-nums">
                        {cliente.solicitudesCount}
                      </td>
                      <td className="px-4 py-5 text-xs font-semibold whitespace-nowrap tabular-nums">
                        {cliente.totalFacturado}
                      </td>
                      <td className="px-4 py-5">
                        <EditButton
                          cliente={cliente}
                          onClick={() => openEdit(cliente)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="divide-y divide-[#EFEDF4] xl:hidden">
              {filtered.map((cliente) => (
                <article key={cliente.id} className="space-y-4 p-4 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[#787187]">
                      {cliente.tipoDocumento} · {cliente.numeroDocumento}
                    </span>
                    <StatusBadge cliente={cliente} />
                  </div>
                  <Customer cliente={cliente} />
                  <div className="space-y-1 text-xs break-all text-[#787187]">
                    <p className="font-medium text-[#211B35]">
                      {cliente.contactoNombre}
                    </p>
                    <p>{cliente.correo}</p>
                    <p>{cliente.telefono}</p>
                  </div>
                  <div className="flex flex-wrap items-end justify-between gap-3 border-t border-[#EFEDF4] pt-3">
                    <div>
                      <p className="text-[11px] text-[#787187]">Proyectos</p>
                      <p className="mt-1 text-sm font-semibold">-</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#787187]">Facturado</p>
                      <p className="mt-1 text-sm font-semibold">-</p>
                    </div>
                    <EditButton
                      cliente={cliente}
                      onClick={() => openEdit(cliente)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
        <footer className="border-t border-[#E7E5ED] px-5 py-4 text-xs text-[#787187]">
          Mostrando {filtered.length} de {stats.total} clientes
        </footer>
      </section>
      {drawer && (
        <ClienteFormDrawer
          key={drawer.cliente?.id ?? 'new'}
          clienteToEdit={drawer.cliente}
          onClose={close}
          onSave={save}
        />
      )}
    </div>
  );
}
