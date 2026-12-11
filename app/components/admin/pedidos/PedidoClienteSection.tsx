'use client';

import { useMemo, useState } from 'react';
import {
  ESTADO_CLIENTE_CONFIG,
  type Cliente,
} from '../clientes/clientes.types';

interface Props {
  clienteId: string | null;
  clientes: Cliente[];
  onChange: (clienteId: string | null) => void;
  onCreate: () => void;
  disabled?: boolean;
}

const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const secondary =
  'cursor-pointer rounded-xl border border-[#E7E5ED] bg-white px-4 py-2.5 text-xs font-semibold text-[#787187] transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 disabled:opacity-50';

export function PedidoClienteSection({
  clienteId,
  clientes,
  onChange,
  onCreate,
  disabled = false,
}: Props) {
  const [searching, setSearching] = useState(false);
  const [busqueda, setBusqueda] = useState('');

  const cliente = clientes.find((c) => c.id === clienteId) ?? null;

  const filtered = useMemo(() => {
    const texto = normalize(busqueda);

    return clientes
      .filter((c) =>
        normalize(
          [
            c.codigo,
            c.razonSocial,
            c.numeroDocumento,
            c.correo,
            c.contactoNombre,
          ].join(' ')
        ).includes(texto)
      )
      .slice(0, 15);
  }, [clientes, busqueda]);

  const selectCliente = (id: string | null) => {
    onChange(id);
    setSearching(false);
    setBusqueda('');
  };

  return (
    <section className="space-y-3 border-t border-[#E7E5ED] pt-6">
      <div>
        <div className="flex items-center gap-2">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 text-violet-600"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8m6 10v-2a4 4 0 0 0-3-3.9" />
            <circle cx="9" cy="7" r="4" />
          </svg>
          <h3 className="text-sm font-bold">Cliente asociado</h3>
        </div>
        <p className="mt-1 text-xs text-[#787187]">
          Centraliza el historial comercial de esta solicitud.
        </p>
      </div>

      {cliente ? (
        <div className="space-y-3 rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-white">
              {cliente.razonSocial
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((word) => word.charAt(0))
                .join('')
                .toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold break-words text-[#211B35]">
                {cliente.razonSocial}
              </p>
              <p className="mt-1 text-xs text-[#787187]">
                {cliente.codigo} · {cliente.tipoDocumento}{' '}
                {cliente.numeroDocumento}
              </p>
            </div>

            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ring-inset ${ESTADO_CLIENTE_CONFIG[cliente.estado].badgeClass}`}
            >
              {ESTADO_CLIENTE_CONFIG[cliente.estado].label}
            </span>
          </div>

          <div className="space-y-1 border-t border-violet-100 pt-3 text-xs text-[#605970]">
            <p className="font-medium">{cliente.contactoNombre}</p>
            <p className="break-all">{cliente.correo}</p>
            <p>{cliente.telefono}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={disabled}
              onClick={() => setSearching((prev) => !prev)}
              className={secondary}
            >
              Cambiar cliente
            </button>
            <button
              type="button"
              disabled={disabled}
              onClick={() => selectCliente(null)}
              className="cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-50"
            >
              Desvincular
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="rounded-2xl border border-dashed border-[#DCD8E6] bg-[#F8F7FB] p-4">
            <p className="text-sm font-semibold text-[#605970]">
              {clienteId
                ? 'Cliente vinculado no disponible'
                : 'Sin cliente vinculado'}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#787187]">
              Selecciona un cliente del directorio o registra uno nuevo.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={disabled}
              onClick={() => setSearching((prev) => !prev)}
              className={secondary}
            >
              Vincular existente
            </button>
            <button
              type="button"
              disabled={disabled || !!clienteId}
              onClick={onCreate}
              className="cursor-pointer rounded-xl bg-violet-600 px-3 py-2.5 text-xs font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
            >
              + Crear cliente
            </button>
          </div>
        </>
      )}

      {searching && (
        <div className="space-y-3 rounded-2xl border border-[#E7E5ED] bg-white p-3">
          <input
            type="search"
            aria-label="Buscar cliente"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar nombre, documento o correo..."
            disabled={disabled}
            className="w-full rounded-xl border border-[#E7E5ED] bg-[#F8F7FB] px-3 py-2.5 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />

          <div className="max-h-60 space-y-1 overflow-y-auto overscroll-contain">
            {filtered.length === 0 ? (
              <p className="px-3 py-6 text-center text-xs text-[#787187]">
                No se encontraron clientes.
              </p>
            ) : (
              filtered.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  disabled={disabled}
                  onClick={() => selectCliente(c.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-colors disabled:opacity-50 ${clienteId === c.id ? 'bg-violet-50' : 'hover:bg-[#F8F7FB]'}`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold break-words text-[#211B35]">
                      {c.razonSocial}
                    </p>
                    <p className="mt-1 text-[11px] text-[#787187]">
                      {c.codigo} · {c.numeroDocumento}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold text-violet-700">
                    {clienteId === c.id ? 'Seleccionado' : 'Seleccionar'}
                  </span>
                </button>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={() => setSearching(false)}
            className="w-full cursor-pointer py-1 text-center text-xs font-medium text-[#787187] hover:text-violet-700"
          >
            Cerrar buscador
          </button>
        </div>
      )}
    </section>
  );
}
