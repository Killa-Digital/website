"use client";

import { useEffect, useRef } from "react";
import {
    ACCION_LABELS,
    ENTIDAD_LABELS,
    ORIGEN_LABELS,
    CAMPO_LABELS,
    type Actividad,
    type ActividadValor,
} from "@/app/types/actividad.types";
import { ESTADO_CONFIG, TIPO_LABELS } from "@/app/types/solicitudes.types";

interface Props {
    actividad: Actividad;
    onClose: () => void;
}

const dateFormatter = new Intl.DateTimeFormat("es-PE", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Lima",
});

const moneyFormatter = new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
});

function formatValue(campo: string, value: ActividadValor) {
    if (value === null || value === "") return "Sin asignar";
    if (typeof value === "boolean") return value ? "Sí" : "No";

    if (campo === "monto_cotizado" && typeof value === "number") {
        return moneyFormatter.format(value);
    }

    if (campo === "estado" && typeof value === "string") {
        if (Object.hasOwn(ESTADO_CONFIG, value)) return ESTADO_CONFIG[value as keyof typeof ESTADO_CONFIG].label;

        const estados: Record<string, string> = { activo: "Activo", inactivo: "Inactivo", prospecto: "Prospecto" };
        return estados[value] ?? value;
    }

    if (campo === "tipo" && typeof value === "string" && Object.hasOwn(TIPO_LABELS, value)) {
        return TIPO_LABELS[value as keyof typeof TIPO_LABELS];
    }

    if (campo === "rol") return value === "owner" ? "Propietario" : value === "admin" ? "Administrador" : String(value);

    return String(value);
}

export function ActividadDetailDrawer({ actividad, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (dialog && !dialog.open) dialog.showModal();
    }, []);

    const campos = Array.from(new Set([...actividad.camposModificados, ...Object.keys(actividad.cambios)]));

    return (
        <dialog ref={dialogRef} onClose={onClose} onClick={event => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} aria-labelledby="actividad-detail-title" className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[540px] overflow-hidden border-0 bg-transparent p-0 backdrop:bg-[#19152C]/40 backdrop:backdrop-blur-sm">
            <div className="flex h-full flex-col bg-[#F5F5FA] text-[#211B35]">
                <header className="flex items-start justify-between gap-4 border-b border-[#E7E5ED] bg-white p-6">
                    <div>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-violet-600">Registro #{actividad.id}</p>
                        <h2 id="actividad-detail-title" className="mt-2 text-2xl font-bold tracking-tight">Detalle de actividad</h2>
                    </div>

                    <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar detalle" className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#F5F5FA] text-[#787187] transition-colors hover:bg-violet-100 hover:text-violet-700">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5">
                            <path d="m6 6 12 12M18 6 6 18" />
                        </svg>
                    </button>
                </header>

                <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
                    <section className="rounded-2xl border border-[#E7E5ED] bg-white p-5">
                        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">{ACCION_LABELS[actividad.accion]}</span>
                        <h3 className="mt-4 text-xl font-bold">{ENTIDAD_LABELS[actividad.entidad]}</h3>

                        <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <dt className="text-xs text-[#787187]">Responsable</dt>
                                <dd className="mt-1 break-words text-sm font-semibold">{actividad.administradorNombre ?? ORIGEN_LABELS[actividad.origen]}</dd>
                            </div>
                            <div>
                                <dt className="text-xs text-[#787187]">Origen</dt>
                                <dd className="mt-1 text-sm font-semibold">{ORIGEN_LABELS[actividad.origen]}</dd>
                            </div>
                            <div className="sm:col-span-2">
                                <dt className="text-xs text-[#787187]">Fecha y hora</dt>
                                <dd className="mt-1 text-sm font-semibold">{dateFormatter.format(new Date(actividad.fechaCreacion))}</dd>
                            </div>
                            <div className="sm:col-span-2">
                                <dt className="text-xs text-[#787187]">Identificador del registro</dt>
                                <dd className="mt-1 break-all font-mono text-xs">{actividad.entidadId}</dd>
                            </div>
                        </dl>
                    </section>

                    <section className="space-y-3">
                        <h3 className="text-sm font-bold">Cambios registrados</h3>

                        {campos.length === 0 && (
                            <div className="rounded-2xl border border-[#E7E5ED] bg-white p-5 text-sm leading-relaxed text-[#787187]">
                                Este evento no contiene cambios individuales de campos.
                            </div>
                        )}

                        {campos.map(campo => {
                            const cambio = actividad.cambios[campo];
                            const label = CAMPO_LABELS[campo] ?? campo;

                            return (
                                <div key={campo} className="rounded-2xl border border-[#E7E5ED] bg-white p-4">
                                    <p className="mb-3 text-sm font-semibold">{label}</p>

                                    {typeof cambio === "object" && cambio !== null ? (
                                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                            <div className="min-w-0 rounded-xl bg-red-50 p-3">
                                                <p className="text-[10px] font-semibold uppercase text-red-500">Anterior</p>
                                                <p className="mt-1 break-all text-sm font-medium text-red-700">{formatValue(campo, cambio.anterior)}</p>
                                            </div>
                                            <div className="min-w-0 rounded-xl bg-emerald-50 p-3">
                                                <p className="text-[10px] font-semibold uppercase text-emerald-600">Nuevo</p>
                                                <p className="mt-1 break-all text-sm font-medium text-emerald-700">{formatValue(campo, cambio.nuevo)}</p>
                                            </div>
                                        </div>
                                    ) : cambio !== undefined ? (
                                        <p className="break-all rounded-xl bg-violet-50 p-3 text-sm text-violet-700">{formatValue(campo, cambio)}</p>
                                    ) : (
                                        <p className="text-xs leading-relaxed text-[#787187]">Campo modificado. Sus valores no se almacenan en el historial.</p>
                                    )}
                                </div>
                            );
                        })}
                    </section>
                </div>

                <footer className="border-t border-[#E7E5ED] bg-white p-5">
                    <p className="mb-3 text-center text-xs text-[#787187]">Registro de auditoría protegido · Solo lectura</p>
                    <button type="button" onClick={() => dialogRef.current?.close()} className="w-full cursor-pointer rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700">Cerrar detalle</button>
                </footer>
            </div>
        </dialog>
    );
}