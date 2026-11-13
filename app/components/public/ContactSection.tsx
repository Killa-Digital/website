"use client";

import { useState } from "react";
import { Button } from "../ui/Button";

export function ContactSection() {
    const [enviado, setEnviado] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Aquí conectaremos el fetch('/api/pedidos') en el siguiente paso
        setEnviado(true);
    };

    return (
        <div className="relative min-h-screen w-full bg-[#047857] text-white flex items-center py-24 overflow-hidden">
            <div className="pointer-events-none fixed inset-0 z-0">
                <div className="container mx-auto h-full border-x border-white/15" />
                <div className="absolute top-20 left-0 w-full border-b border-white/20" />
                <div className="absolute bottom-16 left-0 w-full border-t border-white/20" />
            </div>

            <div className="container relative z-10 mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 border-y border-white/30">

                    <div className="lg:col-span-5 py-10 lg:pr-12 lg:border-r border-white/30 flex flex-col justify-between">
                        <div>
                            <div className="inline-flex items-center gap-3">
                <span className="bg-white px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest text-[#047857]">
                  CONTACTO
                </span>
                                <span className="font-mono text-xs font-bold tracking-widest uppercase text-white">
                  COTIZACIONES & PROYECTOS
                </span>
                            </div>

                            <h1 className="mt-6 text-4xl sm:text-5xl xl:text-6xl font-black tracking-tighter uppercase leading-[0.95]">
                                INICIEMOS TU PRÓXIMO SISTEMA
                            </h1>

                            <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed">
                                Completa los datos de tu requerimiento. Analizaremos tu caso y te enviaremos una propuesta técnica detallada.
                            </p>
                        </div>

                        <div className="mt-10 grid grid-cols-2 border border-white/30 divide-x divide-white/30 bg-slate-950/25 font-mono">
                            <div className="p-5">
                                <span className="block text-xs text-white/70">UBICACIÓN</span>
                                <strong className="mt-1 block text-base sm:text-lg font-bold text-white">
                                    LIMA, PERÚ
                                </strong>
                                <span className="mt-0.5 block text-xs text-white/80">Atención remota global</span>
                            </div>
                            <div className="p-5">
                                <span className="block text-xs text-white/70">TIEMPO DE RESPUESTA</span>
                                <strong className="mt-1 block text-base sm:text-lg font-bold text-white">
                                    &lt; 24 HORAS
                                </strong>
                                <span className="mt-0.5 block text-xs text-white/80">Días hábiles</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 bg-slate-950/30 p-8 md:p-12 flex flex-col justify-center">
                        {enviado ? (
                            <div className="border border-white/30 bg-slate-950/40 p-10 text-center space-y-5">
                <span className="inline-block bg-white text-slate-950 font-mono text-xs font-extrabold px-3 py-1 uppercase tracking-widest">
                  ESTADO // REGISTRADO
                </span>
                                <h3 className="text-3xl font-black uppercase tracking-tight">
                                    ¡Solicitud recibida!
                                </h3>
                                <p className="text-white/90 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                                    Hemos registrado tu requerimiento en nuestro sistema. Nos pondremos en contacto contigo a la brevedad.
                                </p>
                                <div className="pt-2">
                                    <Button onClick={() => setEnviado(false)} variant="solid-white">
                                        Enviar otra solicitud →
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="flex items-center justify-between border-b border-white/25 pb-3 font-mono text-xs text-white/80">
                                    <span>// FORMULARIO DE REQUERIMIENTO TÉCNICO</span>
                                    <span>[PASO 01/01]</span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-2">
                                            01. Nombre o Empresa *
                                        </label>
                                        <input
                                            type="text"
                                            name="cliente"
                                            required
                                            placeholder="Ej. Grupo Comercial SAC"
                                            className="w-full rounded-none border border-white/35 bg-slate-950/40 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-white focus:bg-slate-950/60 focus:outline-none transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-2">
                                            02. Correo electrónico *
                                        </label>
                                        <input
                                            type="email"
                                            name="correo"
                                            required
                                            placeholder="contacto@empresa.com"
                                            className="w-full rounded-none border border-white/35 bg-slate-950/40 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-white focus:bg-slate-950/60 focus:outline-none transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-2">
                                            03. Teléfono / WhatsApp *
                                        </label>
                                        <input
                                            type="tel"
                                            name="telefono"
                                            required
                                            placeholder="+51 999 999 999"
                                            className="w-full rounded-none border border-white/35 bg-slate-950/40 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-white focus:bg-slate-950/60 focus:outline-none transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-2">
                                            04. Tipo de solución *
                                        </label>
                                        <select
                                            name="tipo"
                                            className="w-full rounded-none border border-white/35 bg-slate-900 px-4 py-3.5 text-sm text-white focus:border-white focus:outline-none transition-colors"
                                        >
                                            <option value="sistema">Sistema Web a Medida / Intranet</option>
                                            <option value="web">Página Corporativa / Landing Page</option>
                                            <option value="ecommerce">E-Commerce / Plataforma de Pedidos</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-white mb-2">
                                        05. Detalles del proyecto *
                                    </label>
                                    <textarea
                                        name="detalles"
                                        rows={4}
                                        required
                                        placeholder="Cuéntanos brevemente qué necesitas automatizar o construir..."
                                        className="w-full rounded-none border border-white/35 bg-slate-950/40 px-4 py-3.5 text-sm text-white placeholder-white/40 focus:border-white focus:bg-slate-950/60 focus:outline-none transition-colors"
                                    />
                                </div>

                                <div className="pt-2">
                                    <Button type="submit" variant="solid-white" className="w-full">
                                        Enviar solicitud de proyecto →
                                    </Button>
                                </div>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}