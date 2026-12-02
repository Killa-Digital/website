
"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ESTADO_CONFIG, TIPO_LABELS, TIPO_COLORS, type EstadoPedido, type Pedido, type PedidoUpdate } from "./pedidos.types";
import { formatDate } from "./usePedidos";
import { PedidoClienteSection } from "./PedidoClienteSection";
import type { Cliente } from "../clientes/clientes.types";

interface PedidoDetailDrawerProps {
    pedido: Pedido;
    clientes: Cliente[];
    onClose: () => void;
    onSave: (updated: PedidoUpdate) => void | Promise<void>;
    onLinkCliente: (clienteId: string | null) => Promise<void>;
    onCreateCliente: () => void;
}

const inputClass = "w-full rounded-xl border border-[#E7E5ED] bg-[#F8F7FB] px-3.5 py-3 text-sm text-[#211B35] outline-none transition-colors focus:border-violet-400 focus:bg-white focus:ring-2 focus:ring-violet-100 disabled:opacity-60";
const labelClass = "mb-2 block text-xs font-semibold text-[#211B35]";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500";

export function PedidoDetailDrawer({
                                       pedido, clientes, onClose, onSave, onLinkCliente, onCreateCliente,
                                   }: PedidoDetailDrawerProps) {
    const [estado, setEstado] = useState<EstadoPedido>(pedido.estado);
    const [monto, setMonto] = useState(pedido.montoCotizado?.toString() ?? "");
    const [notas, setNotas] = useState(pedido.notasInternas);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [linking, setLinking] = useState(false);
    const [linkError, setLinkError] = useState("");
    const [confirmUnlink, setConfirmUnlink] = useState(false);

    const dialogRef = useRef<HTMLDialogElement>(null);
    const savingRef = useRef(false);
    const titleId = useId();

    const status = ESTADO_CONFIG[pedido.estado];
    const serviceColor = TIPO_COLORS[pedido.tipo];
    const phone = pedido.telefono.replace(/\D/g, "");
    const whatsapp = /^[1-9]\d{7,14}$/.test(phone) && pedido.telefono.trim().startsWith("+") ? phone : null;

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();
        return () => {
            if (dialog?.open) dialog.close();
        };
    }, []);

    const handleLinkCliente = async (clienteId: string | null) => {
        if (savingRef.current) return;

        savingRef.current = true;
        setLinking(true);
        setLinkError("");

        try {
            await onLinkCliente(clienteId);
            setConfirmUnlink(false);
        } catch (error) {
            setLinkError(error instanceof Error ? error.message : "No se pudo actualizar el cliente.");
        } finally {
            savingRef.current = false;
            setLinking(false);
        }
    };

    const handleSave = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (savingRef.current) return;

        const amount = monto.trim() === "" ? null : Number(monto);

        if (amount !== null && (!Number.isFinite(amount) || amount < 0)) {
            setError("Introduce un presupuesto válido.");
            return;
        }

        if (["cotizado", "en_desarrollo", "entregado"].includes(estado) && amount === null) {
            setError("Registra el presupuesto antes de establecer este estado.");
            return;
        }

        savingRef.current = true;
        setSaving(true);
        setError("");

        try {
            await onSave({
                estado,
                montoCotizado: amount,
                notasInternas: notas.trim(),
            });
            onClose();
        } catch (error) {
            setError(error instanceof Error ? error.message : "No pudimos guardar los cambios. Inténtalo nuevamente.");
        } finally {
            savingRef.current = false;
            setSaving(false);
        }
    };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onCancel={event => {
                event.preventDefault();
                if (!savingRef.current) onClose();
            }}
            onClick={event => {
                if (event.target === event.currentTarget && !savingRef.current) onClose();
            }}
            className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[560px] overflow-hidden bg-transparent p-0 text-[#211B35] backdrop:bg-slate-950/50 sm:p-3"
        >
            <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white shadow-2xl sm:rounded-[24px]">
                <header className="shrink-0 border-b border-[#E7E5ED] p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-violet-700">{pedido.codigo} · Solicitud de proyecto</p>
                            <h2 id={titleId} className="mt-2 break-words text-2xl font-bold tracking-tight">{pedido.cliente}</h2>
                        </div>

                        <button type="button" disabled={saving} onClick={onClose} aria-label="Cerrar solicitud" className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#F5F5FA] text-[#787187] hover:bg-violet-50 hover:text-violet-700 disabled:opacity-50 ${focus}`}>
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${status.badgeClass}`}>
                            <span className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`} />
                            {status.label}
                        </span>
                        <span className="rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ color: serviceColor, backgroundColor: `${serviceColor}12` }}>
                            {TIPO_LABELS[pedido.tipo]}
                        </span>
                    </div>
                </header>

                <form onSubmit={handleSave} aria-busy={saving} className="flex min-h-0 flex-1 flex-col">
                    <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6">
                        <section>
                            <h3 className="mb-3 text-sm font-bold">Información de contacto</h3>

                            <dl className="space-y-3 rounded-2xl border border-[#E7E5ED] bg-[#F8F7FB] p-4 text-sm">
                                <div className="flex flex-wrap justify-between gap-2">
                                    <dt className="text-[#787187]">Cliente</dt>
                                    <dd className="break-all font-medium">{pedido.cliente}</dd>
                                </div>
                                <div className="flex flex-wrap justify-between gap-2">
                                    <dt className="text-[#787187]">Correo electrónico</dt>
                                    <dd className="break-all font-medium text-violet-700">
                                        <a href={`mailto:${pedido.correo}`} className="hover:underline">{pedido.correo}</a>
                                    </dd>
                                </div>
                                <div className="flex flex-wrap justify-between gap-2">
                                    <dt className="text-[#787187]">Teléfono</dt>
                                    <dd className="font-medium">{pedido.telefono}</dd>
                                </div>
                                <div className="flex flex-wrap justify-between gap-2">
                                    <dt className="text-[#787187]">Fecha de solicitud</dt>
                                    <dd className="font-medium tabular-nums">{formatDate(pedido.fechaCreacion)}</dd>
                                </div>
                            </dl>

                            <div className="mt-3 grid grid-cols-2 gap-2">
                                {whatsapp ? (
                                    <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={`rounded-xl bg-emerald-50 px-3 py-3 text-center text-xs font-semibold text-emerald-700 hover:bg-emerald-100 ${focus}`}>
                                        WhatsApp ↗
                                    </a>
                                ) : (
                                    <span className="rounded-xl bg-slate-50 px-3 py-3 text-center text-xs text-[#787187]">
                                        Falta número internacional
                                    </span>
                                )}
                                <a href={`mailto:${pedido.correo}`} className={`rounded-xl bg-violet-50 px-3 py-3 text-center text-xs font-semibold text-violet-700 hover:bg-violet-100 ${focus}`}>
                                    Enviar correo ↗
                                </a>
                            </div>
                        </section>

                        <section>
                            <h3 className="mb-3 text-sm font-bold">Requerimiento del cliente</h3>
                            <div className="whitespace-pre-wrap break-words rounded-2xl border border-[#E7E5ED] bg-[#F8F7FB] p-4 text-sm leading-relaxed text-[#605970]">
                                {pedido.detalles}
                            </div>
                        </section>

                        <section className="space-y-4 border-t border-[#E7E5ED] pt-6">
                            <PedidoClienteSection
                                clienteId={pedido.clienteId}
                                clientes={clientes}
                                disabled={saving || linking}
                                onCreate={onCreateCliente}
                                onChange={id => {
                                    if (id === null) {
                                        setConfirmUnlink(true);
                                    } else {
                                        setConfirmUnlink(false);
                                        void handleLinkCliente(id);
                                    }
                                }}
                            />

                            {confirmUnlink && (
                                <div className="space-y-3 rounded-xl border border-rose-100 bg-rose-50 p-4">
                                    <p className="text-xs font-semibold text-rose-800">¿Desvincular este cliente?</p>
                                    <p className="text-xs leading-relaxed text-rose-700">El cliente y la solicitud seguirán existiendo. Solo se eliminará su asociación.</p>

                                    <div className="flex justify-end gap-2">
                                        <button type="button" disabled={linking} onClick={() => setConfirmUnlink(false)} className="cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100">Cancelar</button>
                                        <button type="button" disabled={linking} onClick={() => handleLinkCliente(null)} className="cursor-pointer rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold hover:bg-rose-700 disabled:opacity-50">Confirmar</button>
                                    </div>
                                </div>
                            )}

                            {linking && (
                                <p role="status" className="text-xs font-medium text-violet-700">Actualizando cliente asociado...</p>
                            )}

                            {linkError && (
                                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">{linkError}</p>
                            )}

                            <div>
                                <h3 className="text-lg font-bold">Gestión interna</h3>
                                <p className="mt-1 text-xs text-[#787187]">Actualiza la situación comercial de esta solicitud.</p>
                            </div>

                            <fieldset disabled={saving} className="space-y-4">
                                <legend className="sr-only">Datos administrativos</legend>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <label>
                                        <span className={labelClass}>Estado comercial</span>
                                        <select value={estado} onChange={e => setEstado(e.target.value as EstadoPedido)} className={inputClass}>
                                            {(Object.keys(ESTADO_CONFIG) as EstadoPedido[]).map(key => (
                                                <option key={key} value={key}>{ESTADO_CONFIG[key].label}</option>
                                            ))}
                                        </select>
                                    </label>

                                    <label>
                                        <span className={labelClass}>Presupuesto (S/)</span>
                                        <input type="number" min="0" step="0.01" value={monto} onChange={e => setMonto(e.target.value)} placeholder="0.00" className={inputClass} />
                                    </label>
                                </div>

                                <label className="block">
                                    <span className={labelClass}>Notas internas</span>
                                    <textarea rows={5} maxLength={5000} value={notas} onChange={e => setNotas(e.target.value)} placeholder="Registra acuerdos, reuniones y observaciones sobre este proyecto..." className={`${inputClass} resize-y`} />
                                </label>

                                <p className="text-[11px] text-[#787187]">Estas notas no forman parte del formulario público.</p>
                            </fieldset>

                            {error && (
                                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">{error}</p>
                            )}
                        </section>
                    </div>

                    <footer className="flex shrink-0 items-center justify-end gap-3 border-t border-[#E7E5ED] bg-white p-5 sm:p-6">
                        <button type="button" disabled={saving || linking} onClick={onClose} className={`cursor-pointer rounded-full border border-[#E7E5ED] px-5 py-3 text-xs font-semibold text-[#787187] hover:bg-[#F5F5FA] disabled:opacity-50 ${focus}`}>
                            Cancelar
                        </button>
                        <button type="submit" disabled={saving || linking} className={`cursor-pointer rounded-full bg-violet-600 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-60 ${focus}`}>
                            {saving ? "Guardando..." : "Guardar cambios"}
                        </button>
                    </footer>
                </form>
            </div>
        </dialog>
    );
}
