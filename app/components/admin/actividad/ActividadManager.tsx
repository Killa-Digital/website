'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ActividadFilters } from './ActividadFilters';
import { ActividadDetailDrawer } from './ActividadDetailDrawer';
import {
  ENTIDAD_LABELS,
  ACCION_LABELS,
  ORIGEN_LABELS,
  CAMPO_LABELS,
  type Actividad,
  type ActividadFilters as Filters,
  type ActividadResult,
} from '@/app/types/actividad.types';

interface Props {
  result: ActividadResult;
  filters: Filters;
  administradores: { id: string; nombre: string }[];
}

const dateFormatter = new Intl.DateTimeFormat('es-PE', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'America/Lima',
});

const accionStyles = {
  creacion: 'bg-emerald-50 text-emerald-700',
  actualizacion: 'bg-violet-50 text-violet-700',
  eliminacion: 'bg-red-50 text-red-700',
};

function getActivityTitle(item: Actividad) {
  if (item.entidad === 'solicitudes') {
    if (item.accion === 'creacion') return 'Solicitud recibida';
    if (item.accion === 'eliminacion') return 'Solicitud eliminada';
    if (
      item.camposModificados.length === 1 &&
      item.camposModificados.includes('cliente_id')
    )
      return 'Vinculación de cliente actualizada';
    if (
      item.camposModificados.length === 1 &&
      item.camposModificados.includes('monto_cotizado')
    )
      return 'Presupuesto actualizado';
    if (
      item.camposModificados.length === 1 &&
      item.camposModificados.includes('estado')
    )
      return 'Estado actualizado';
    return 'Solicitud actualizada';
  }

  if (item.entidad === 'clientes') {
    if (item.accion === 'creacion') return 'Cliente registrado';
    if (item.accion === 'eliminacion') return 'Cliente eliminado';
    return 'Cliente actualizado';
  }

  if (item.accion === 'creacion') return 'Administrador registrado';
  if (item.accion === 'eliminacion') return 'Administrador eliminado';
  return 'Administrador actualizado';
}

function ActivityIcon({ item }: { item: Actividad }) {
  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accionStyles[item.accion]}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        {item.entidad === 'clientes' ? (
          <>
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
          </>
        ) : item.entidad === 'administradores' ? (
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11ZM9 12l2 2 4-4" />
        ) : (
          <>
            <rect x="5" y="4" width="14" height="17" rx="2" />
            <path d="M9 9h6M9 13h6M9 17h4" />
          </>
        )}
      </svg>
    </div>
  );
}

export function ActividadManager({ result, filters, administradores }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = result.items.find((item) => item.id === selectedId);

  function goToPage(page: number) {
    const params = new URLSearchParams();

    for (const [key, value] of Object.entries(filters)) {
      if (key !== 'page' && value) params.set(key, String(value));
    }

    if (page > 1) params.set('page', String(page));

    setSelectedId(null);
    startTransition(() =>
      router.push(`/actividad${params.size ? `?${params.toString()}` : ''}`)
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.2em] text-violet-600 uppercase">
            Seguridad / Auditoría
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#211B35] sm:text-4xl">
            Historial de actividad
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#787187]">
            Consulta las operaciones realizadas en tu espacio de trabajo.
          </p>
        </div>

        <button
          type="button"
          onClick={() => startTransition(() => router.refresh())}
          disabled={pending}
          className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E7E5ED] bg-white px-4 py-3 text-sm font-medium text-[#211B35] transition-colors hover:border-violet-300 disabled:opacity-60"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 text-violet-600 ${pending ? 'animate-spin motion-reduce:animate-none' : ''}`}
          >
            <path d="M20 7v5h-5M4 17v-5h5M5.5 8a7.5 7.5 0 0 1 12.8-3L20 7M4 17l1.7 2A7.5 7.5 0 0 0 18.5 16" />
          </svg>
          Actualizar
        </button>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            label: 'Resultados encontrados',
            value: result.total,
            caption: 'Según los filtros aplicados',
          },
          {
            label: 'Registros visibles',
            value: result.items.length,
            caption: 'En esta página',
          },
          {
            label: 'Responsables recientes',
            value: administradores.length,
            caption: 'Según el historial disponible',
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#E7E5ED] bg-white p-5"
          >
            <p className="text-sm font-medium text-[#787187]">{item.label}</p>
            <p className="mt-3 text-3xl font-bold tracking-tight text-[#211B35]">
              {item.value.toLocaleString('es-PE')}
            </p>
            <p className="mt-2 text-xs text-[#787187]">{item.caption}</p>
          </div>
        ))}
      </section>

      <section className="overflow-hidden rounded-[22px] border border-[#E7E5ED] bg-white">
        <div className="border-b border-[#E7E5ED] p-5 sm:p-6">
          <ActividadFilters
            key={JSON.stringify(filters)}
            filters={filters}
            administradores={administradores}
          />
        </div>

        <div className="flex items-center justify-between gap-3 border-b border-[#E7E5ED] px-5 py-4 sm:px-6">
          <h2 className="text-sm font-bold text-[#211B35]">
            Registro de operaciones
          </h2>
          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
            Solo lectura
          </span>
        </div>

        {result.items.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-8 w-8"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>
            <h3 className="mt-4 font-bold text-[#211B35]">
              No encontramos actividad
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#787187]">
              Las operaciones realizadas aparecerán aquí. También puedes
              modificar los filtros de búsqueda.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E7E5ED]">
            {result.items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className="flex w-full cursor-pointer items-start gap-3 px-4 py-5 text-left transition-colors hover:bg-[#FAF9FD] sm:items-center sm:gap-4 sm:px-6"
              >
                <ActivityIcon item={item} />

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#211B35]">
                    {getActivityTitle(item)}
                  </p>
                  <p className="mt-1 text-xs break-words text-[#787187]">
                    {item.administradorNombre ?? ORIGEN_LABELS[item.origen]} ·{' '}
                    {ENTIDAD_LABELS[item.entidad]}
                  </p>

                  {item.camposModificados.length > 0 && (
                    <p className="mt-2 text-xs break-words text-[#787187]">
                      {item.camposModificados
                        .map((campo) => CAMPO_LABELS[campo] ?? campo)
                        .join(', ')}
                    </p>
                  )}

                  <p className="mt-2 text-[11px] text-[#787187] sm:hidden">
                    {dateFormatter.format(new Date(item.fechaCreacion))}
                  </p>
                </div>

                <span
                  className={`hidden rounded-full px-3 py-1 text-[11px] font-semibold lg:inline-flex ${accionStyles[item.accion]}`}
                >
                  {ACCION_LABELS[item.accion]}
                </span>

                <div className="hidden min-w-[130px] text-right sm:block">
                  <p className="text-xs font-medium text-[#211B35]">
                    {dateFormatter.format(new Date(item.fechaCreacion))}
                  </p>
                  <p className="mt-1 text-[10px] text-[#787187]">#{item.id}</p>
                </div>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 h-4 w-4 shrink-0 text-[#787187] sm:mt-0"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E5ED] p-5 sm:px-6">
          <p className="text-xs text-[#787187]">
            Página {result.page} de {result.totalPages} · {result.total}{' '}
            registros
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(result.page - 1)}
              disabled={pending || result.page <= 1}
              className="cursor-pointer rounded-lg border border-[#E7E5ED] px-3 py-2 text-xs font-semibold text-[#211B35] hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              type="button"
              onClick={() => goToPage(result.page + 1)}
              disabled={
                pending ||
                result.page >= result.totalPages ||
                result.page >= 10000
              }
              className="cursor-pointer rounded-lg border border-[#E7E5ED] px-3 py-2 text-xs font-semibold text-[#211B35] hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        </footer>
      </section>

      <div className="flex items-center gap-3 rounded-2xl border border-violet-100 bg-violet-50 p-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 shrink-0 text-violet-600"
        >
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11ZM9 12l2 2 4-4" />
        </svg>
        <p className="text-xs leading-relaxed text-violet-800">
          Las actividades se registran automáticamente desde la base de datos.
          Este historial no puede modificarse desde el espacio de trabajo.
        </p>
      </div>

      {selected && (
        <ActividadDetailDrawer
          key={selected.id}
          actividad={selected}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
