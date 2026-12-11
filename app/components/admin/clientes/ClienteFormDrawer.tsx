'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import {
  ESTADO_CLIENTE_CONFIG,
  type Cliente,
  type ClienteInput,
  type EstadoCliente,
  type TipoDocumento,
} from './clientes.types';
import { formatMoney } from './useClientes';

interface Props {
  clienteToEdit: Cliente | null;
  initialValues?: Partial<ClienteInput>;
  onClose: () => void;
  onSave: (input: ClienteInput, id: string | null) => Promise<void>;
}

const input =
  'w-full rounded-xl border border-[#E7E5ED] bg-[#F8F7FB] px-3.5 py-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 disabled:opacity-60';
const label = 'mb-2 block text-xs font-semibold text-[#211B35]';
const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500';

export function ClienteFormDrawer({
  clienteToEdit,
  initialValues,
  onClose,
  onSave,
}: Props) {
  const values = clienteToEdit ?? initialValues;
  const [tipoDocumento, setTipoDocumento] = useState<TipoDocumento>(
    values?.tipoDocumento ?? 'RUC'
  );
  const [numeroDocumento, setNumeroDocumento] = useState(
    values?.numeroDocumento ?? ''
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const busy = useRef(false);
  const title = useId();
  const isNew = !clienteToEdit;
  const length = tipoDocumento === 'RUC' ? 11 : 8;

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => {
      if (node?.open) node.close();
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy.current) return;

    const form = new FormData(e.currentTarget);
    const read = (key: string) => String(form.get(key) ?? '').trim();

    const razonSocial = read('razonSocial');
    const contactoNombre = read('contactoNombre');
    const correo = read('correo');
    const telefono = read('telefono');
    const estado = read('estado') as EstadoCliente;

    if (!razonSocial || !contactoNombre || !correo || !telefono) {
      setError('Completa todos los campos requeridos.');
      return;
    }

    if (!new RegExp(`^\\d{${length}}$`).test(numeroDocumento)) {
      setError(`El ${tipoDocumento} debe contener ${length} dígitos.`);
      return;
    }

    if (!Object.prototype.hasOwnProperty.call(ESTADO_CLIENTE_CONFIG, estado)) {
      setError('Selecciona un estado válido.');
      return;
    }

    const input: ClienteInput = {
      razonSocial,
      tipoDocumento,
      numeroDocumento,
      contactoNombre,
      correo,
      telefono,
      estado,
    };

    busy.current = true;
    setSaving(true);
    setError('');

    try {
      await onSave(input, clienteToEdit?.id ?? null);
      onClose();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar el cliente.'
      );
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={title}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy.current) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy.current) onClose();
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[560px] overflow-hidden bg-transparent p-0 text-[#211B35] backdrop:bg-slate-950/50 sm:p-3"
    >
      <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white shadow-2xl sm:rounded-[24px]">
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E7E5ED] p-5 sm:p-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.15em] text-violet-700 uppercase">
              {clienteToEdit?.codigo ?? 'Nuevo registro'} · Directorio
            </p>
            <h2 id={title} className="mt-2 text-2xl font-bold tracking-tight">
              {isNew ? 'Nuevo cliente' : 'Editar cliente'}
            </h2>
            <p className="mt-1 text-xs text-[#787187]">
              Información comercial y de contacto.
            </p>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            aria-label="Cerrar"
            className={`h-10 w-10 shrink-0 rounded-xl bg-[#F5F5FA] text-xl hover:bg-violet-50 ${focus}`}
          >
            ×
          </button>
        </header>
        <form
          onSubmit={handleSubmit}
          aria-busy={saving}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6">
            <fieldset disabled={saving} className="space-y-4">
              <legend className="mb-4 text-base font-bold">
                Identificación del cliente
              </legend>
              <label className="block">
                <span className={label}>Razón social o nombre completo *</span>
                <input
                  name="razonSocial"
                  required
                  maxLength={160}
                  defaultValue={values?.razonSocial}
                  className={input}
                  placeholder="Nombre de la empresa o persona"
                />
              </label>
              <div className="grid grid-cols-[1fr_2fr] gap-3">
                <label>
                  <span className={label}>Documento *</span>
                  <select
                    value={tipoDocumento}
                    onChange={(e) => {
                      setTipoDocumento(e.target.value as TipoDocumento);
                      setNumeroDocumento('');
                    }}
                    className={input}
                  >
                    <option>RUC</option>
                    <option>DNI</option>
                  </select>
                </label>
                <label>
                  <span className={label}>Número de {tipoDocumento} *</span>
                  <input
                    required
                    inputMode="numeric"
                    pattern={`[0-9]{${length}}`}
                    maxLength={length}
                    value={numeroDocumento}
                    onChange={(e) =>
                      setNumeroDocumento(
                        e.target.value.replace(/\D/g, '').slice(0, length)
                      )
                    }
                    className={input}
                    placeholder={`${length} dígitos`}
                  />
                </label>
              </div>
              <label className="block">
                <span className={label}>Estado comercial</span>
                <select
                  name="estado"
                  defaultValue={values?.estado ?? 'prospecto'}
                  className={input}
                >
                  {(Object.keys(ESTADO_CLIENTE_CONFIG) as EstadoCliente[]).map(
                    (key) => (
                      <option key={key} value={key}>
                        {ESTADO_CLIENTE_CONFIG[key].label}
                      </option>
                    )
                  )}
                </select>
              </label>
            </fieldset>
            <fieldset
              disabled={saving}
              className="space-y-4 border-t border-[#E7E5ED] pt-5"
            >
              <legend className="text-base font-bold">Datos de contacto</legend>
              <label className="block">
                <span className={label}>Persona de contacto *</span>
                <input
                  name="contactoNombre"
                  autoComplete="name"
                  required
                  maxLength={120}
                  defaultValue={values?.contactoNombre}
                  className={input}
                  placeholder="Nombre del contacto"
                />
              </label>
              <label className="block">
                <span className={label}>Correo electrónico *</span>
                <input
                  name="correo"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  defaultValue={values?.correo}
                  className={input}
                  placeholder="contacto@empresa.pe"
                />
              </label>
              <label className="block">
                <span className={label}>Teléfono / WhatsApp *</span>
                <input
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={30}
                  defaultValue={values?.telefono}
                  className={input}
                  placeholder="+51 999 999 999"
                />
              </label>
            </fieldset>
            <div className="rounded-2xl border border-[#E7E5ED] bg-[#F8F7FB] p-4">
              <h3 className="text-sm font-bold">Historial comercial</h3>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-[#787187]">Proyectos</p>
                  <p className="mt-1 text-xl font-bold">—</p>
                </div>
                <div>
                  <p className="text-xs text-[#787187]">Facturado</p>
                  <p className="mt-1 text-xl font-bold">—</p>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[#787187]">
                Disponible cuando se habiliten los módulos de proyectos y
                facturación.
              </p>
            </div>
            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}
          </div>
          <footer className="flex shrink-0 flex-wrap justify-end gap-3 border-t border-[#E7E5ED] p-5 sm:p-6">
            <button
              type="button"
              disabled={saving}
              onClick={onClose}
              className={`rounded-full border border-[#E7E5ED] px-5 py-3 text-xs font-semibold hover:bg-[#F5F5FA] ${focus}`}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className={`rounded-full bg-violet-600 px-6 py-3 text-xs font-semibold text-white hover:bg-violet-700 disabled:opacity-60 ${focus}`}
            >
              {saving
                ? 'Guardando...'
                : isNew
                  ? 'Crear cliente'
                  : 'Guardar cambios'}
            </button>
          </footer>
        </form>
      </div>
    </dialog>
  );
}
