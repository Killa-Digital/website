"use client";

import { Button } from "../ui/Button";

const PROJECTS = [
    {
        id: "im-shop",
        number: "01",
        code: "PRJ // IM-SHOP",
        status: "EN PRODUCCIÓN",
        title: "IM SHOP",
        category: "E-COMMERCE & TRANSACCIONES",
        description:
            "Plataforma transaccional para recargas con integración de APIs externas, notificaciones automatizadas por correo y panel administrativo privado para validación de pagos.",
        stack: ["React.js", "Next.js", "Supabase", "Tailwind CSS", "Resend"],
        metrics: [
            { label: "ARQUITECTURA", value: "NEXT.JS + SUPABASE" },
            { label: "FLUJO OPERATIVO", value: "TIEMPO REAL 24/7" },
        ],
    },
];

export function ProjectsShowcase() {
    return (
        <div className="relative min-h-screen w-full bg-[#0369A1] text-white flex items-center py-24 overflow-hidden">
            <div className="pointer-events-none fixed inset-0 z-0">
                <div className="container mx-auto h-full border-x border-white/15" />
                <div className="absolute top-20 left-0 w-full border-b border-white/20" />
                <div className="absolute bottom-16 left-0 w-full border-t border-white/20" />
            </div>

            <div className="container relative z-10 mx-auto px-6 md:px-12">
                <div className="border-t border-white/30 py-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
                    <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-3">
              <span className="bg-white px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest text-[#0369A1]">
                PORTAFOLIO
              </span>
                            <span className="font-mono text-xs font-bold tracking-widest uppercase text-white">
                CASOS DE ÉXITO & DESPLIEGUES
              </span>
                        </div>
                        <h1 className="mt-4 text-4xl sm:text-6xl font-black tracking-tighter uppercase leading-[0.95]">
                            SISTEMAS EN PRODUCCIÓN
                        </h1>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-sm sm:text-base text-white/90 leading-relaxed border-l-2 border-white pl-5">
                            Explora las plataformas que hemos construido para optimizar, escalar y digitalizar las operaciones de nuestros clientes.
                        </p>
                    </div>
                </div>

                <div className="border-y border-white/30 divide-y divide-white/30">
                    {PROJECTS.map((project) => (
                        <div key={project.id} className="grid grid-cols-1 lg:grid-cols-12">

                            <div className="lg:col-span-7 py-10 lg:pr-12 lg:border-r border-white/30 flex flex-col justify-between">
                                <div>
                                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="bg-white text-slate-950 font-extrabold px-2.5 py-1">
                      {project.number}
                    </span>
                                        <span className="font-bold tracking-widest uppercase">
                      {project.category}
                    </span>
                                        <span className="border border-white/40 px-2 py-0.5 text-white/90">
                      [{project.status}]
                    </span>
                                    </div>

                                    <h2 className="mt-5 text-4xl sm:text-5xl font-black tracking-tighter uppercase">
                                        {project.title}
                                    </h2>

                                    <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/25">
                  <span className="block font-mono text-xs text-white/70 mb-3 uppercase tracking-wider">
                    // STACK TECNOLÓGICO IMPLEMENTADO
                  </span>
                                    <div className="flex flex-wrap gap-2">
                                        {project.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="border border-white/40 bg-slate-950/30 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white"
                                            >
                        {tech}
                      </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-5 bg-slate-950/30 flex flex-col justify-between divide-y divide-white/30">
                                <div className="p-8 flex flex-col justify-between min-h-[240px]">
                                    <div className="flex items-center justify-between font-mono text-xs text-white/70 border-b border-white/20 pb-3">
                                        <span>{project.code}</span>
                                        <span>VISTA // ARQUITECTURA</span>
                                    </div>

                                    <div className="my-6 grid grid-cols-1 gap-3 font-mono text-xs">
                                        <div className="border border-white/25 bg-white/5 p-3.5 flex justify-between items-center">
                                            <span>01 / FRONTEND CLIENTE</span>
                                            <strong className="text-white">CATÁLOGO & CHECKOUT</strong>
                                        </div>
                                        <div className="border border-white/25 bg-white/5 p-3.5 flex justify-between items-center">
                                            <span>02 / MOTOR DE NOTIFICACIÓN</span>
                                            <strong className="text-white">RESEND API EMAILS</strong>
                                        </div>
                                        <div className="border border-white/25 bg-white/5 p-3.5 flex justify-between items-center">
                                            <span>03 / PANEL ADMINISTRATIVO</span>
                                            <strong className="text-white">VALIDACIÓN & PEDIDOS</strong>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 divide-x divide-white/30 font-mono">
                                    {project.metrics.map((m) => (
                                        <div key={m.label} className="p-6">
                                            <span className="block text-[11px] text-white/70">{m.label}</span>
                                            <strong className="mt-1 block text-base sm:text-lg font-black text-white">
                                                {m.value}
                                            </strong>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                <div className="mt-8 bg-slate-950/35 border border-white/30 p-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
            <span className="font-mono text-xs text-white/70 uppercase tracking-widest">
              // ¿TIENES UN REQUERIMIENTO SIMILAR?
            </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight mt-1">
                            Construimos la plataforma exacta que tu operación necesita
                        </h3>
                    </div>
                    <Button href="/contacto" variant="solid-white" className="shrink-0">
                        Cotizar mi sistema →
                    </Button>
                </div>
            </div>
        </div>
    );
}