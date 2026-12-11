'use client';

import { useRouter } from 'next/navigation';
import { useTransition, type FormEvent } from 'react';
import {
  ACCION_LABELS,
  ENTIDAD_LABELS,
  ORIGEN_LABELS,
  type ActividadFilters as Filters,
} from '@/app/types/actividad.types';

interface Props {
  filters: Filters;
  administradores: { id: string; nombre: string }[];
}

const inputClass =
  'w-full rounded-xl border border-[#E7E5ED] bg-white px-3 py-2.5 text-sm text-[#211B35] outline-none transition-colors focus:border-violet-400 focus:ring-4 focus:ring-violet-100 disabled:opacity-60';
const labelClass = 'mb-2 block text-xs font-semibold text-[#787187]';

export function ActividadFilters({ filters, administradores }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const params = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
      if (typeof value === 'string' && value.trim()) params.set(key, value);
    }

    startTransition(() => {
      router.push(`/actividad${params.size ? `?${params.toString()}` : ''}`);
    });
  }

  function handleReset() {
    startTransition(() => router.push('/actividad'));
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={pending} className="space-y-4">
      <fieldset
        disabled={pending}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <legend className="sr-only">Filtros de actividad</legend>

        <div>
          <label htmlFor="entidad" className={labelClass}>
            Entidad
          </label>
          <select
            id="entidad"
            name="entidad"
            defaultValue={filters.entidad}
            className={inputClass}
          >
            <option value="">Todas las entidades</option>
            {Object.entries(ENTIDAD_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="accion" className={labelClass}>
            Operación
          </label>
          <select
            id="accion"
            name="accion"
            defaultValue={filters.accion}
            className={inputClass}
          >
            <option value="">Todas las operaciones</option>
            {Object.entries(ACCION_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="origen" className={labelClass}>
            Origen
          </label>
          <select
            id="origen"
            name="origen"
            defaultValue={filters.origen}
            className={inputClass}
          >
            <option value="">Todos los orígenes</option>
            {Object.entries(ORIGEN_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="administradorId" className={labelClass}>
            Responsable
          </label>
          <select
            id="administradorId"
            name="administradorId"
            defaultValue={filters.administradorId}
            className={inputClass}
          >
            <option value="">Todos los responsables</option>
            {administradores.map((admin) => (
              <option key={admin.id} value={admin.id}>
                {admin.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="desde" className={labelClass}>
            Desde
          </label>
          <input
            id="desde"
            name="desde"
            type="date"
            min="2000-01-01"
            max="2100-12-31"
            defaultValue={filters.desde}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="hasta" className={labelClass}>
            Hasta
          </label>
          <input
            id="hasta"
            name="hasta"
            type="date"
            min="2000-01-01"
            max="2100-12-31"
            defaultValue={filters.hasta}
            className={inputClass}
          />
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleReset}
          disabled={pending}
          className="cursor-pointer rounded-xl px-4 py-2.5 text-sm font-medium text-[#787187] transition-colors hover:bg-slate-100 disabled:opacity-50"
        >
          Limpiar filtros
        </button>

        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-60"
        >
          {pending ? 'Consultando...' : 'Aplicar filtros'}
        </button>
      </div>
    </form>
  );
}
