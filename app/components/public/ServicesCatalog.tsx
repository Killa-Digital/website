"use client";

import { useState } from "react";
import { Button } from "../ui/Button";

const SERVICES = [
    {
        id: "web",
        number: "01",
        code: "SRV // WEB-CORP",
        title: "PÁGINAS CORPORATIVAS & LANDING PAGES",
        subtitle: "PRESENCIA DIGITAL DE ALTO IMPACTO Y CONVERSIÓN",
        description:
            "Diseñamos sitios veloces, optimizados para buscadores (SEO) y adaptados a dispositivos móviles para captar clientes potenciales desde el primer día.",
        features: [
            "Diseño UI/UX arquitectónico a medida",
            "Optimización de velocidad Core Web Vitals",
            "Formularios conectados a tu correo o CRM",
            "Panel autoadministrable de contenidos",
        ],
        deliverable: "Producción en 1 a 2 semanas",
        bgClass: "bg-[#5B21B6]",
        badgeText: "text-[#5B21B6]",
    },
    {
        id: "sistemas",
        number: "02",
        code: "SRV // SYS-CORE",
        title: "SISTEMAS WEB A MEDIDA & INTRANETS",
        subtitle: "SOFTWARE DISEÑADO PARA LAS REGLAS DE TU NEGOCIO",
        description:
            "Desarrollamos plataformas privadas con control de roles, gestión de pedidos, cotizadores, inventarios y reportes operativos en tiempo real.",
        features: [
            "Control de accesos y roles (RBAC)",
            "Bases de datos relacionales seguras (RLS)",
            "Paneles de administración intuitivos",
            "Integración con pasarelas, hardware y APIs",
        ],
        deliverable: "Arquitectura escalable por módulos",
        bgClass: "bg-[#0369A1]",
        badgeText: "text-[#0369A1]",
    },
    {
        id: "ecommerce",
        number: "03",
        code: "SRV // TX-ENGINE",
        title: "PLATAFORMAS TRANSACCIONALES & CATÁLOGOS",
        subtitle: "VENDE PRODUCTOS O SERVICIOS DIGITALES 24/7",
        description:
            "Implementamos tiendas online y plataformas de recargas o pedidos con flujos de pago locales (Yape, transferencias, tarjetas) y validación inmediata.",
        features: [
            "Flujo de carrito y pasarela de pedidos",
            "Validación de comprobantes y estados",
            "Notificaciones automáticas por correo",
            "Métricas e historial de transacciones",
        ],
        deliverable: "Listo para operar 24/7",
        bgClass: "bg-[#BE123C]",
        badgeText: "text-[#BE123C]",
    },
];

export function ServicesCatalog() {
    const [selected, setSelected] = useState(0);
    const currentService = SERVICES[selected];

    return (
        <div
            className={`relative min-h-screen w-full overflow-hidden transition-colors duration-700 ease-in-out text-white flex items-center py-24 ${currentService.bgClass}`}
        >
            <div className="pointer-events-none fixed inset-0 z-0">
                <div className="container mx-auto h-full border-x border-white/15" />
                <div className="absolute top-20 left-0 w-full border-b border-white/20" />
                <div className="absolute bottom-16 left-0 w-full border-t border-white/20" />
            </div>

            <div className="container relative z-10 mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 border-y border-white/30">

                    <div className="lg:col-span-5 lg:border-r border-white/30 flex flex-col justify-between divide-y divide-white/30">
                        <div className="py-6 lg:pr-8">
                            <div className="inline-flex items-center gap-3">
                <span
                    className={`bg-white px-2.5 py-1 font-mono text-xs font-extrabold tracking-widest ${currentService.badgeText}`}
                >
                  CATÁLOGO
                </span>
                                <span className="font-mono text-xs font-bold tracking-widest uppercase text-white">
                  ESPECIALIDADES TÉCNICAS
                </span>
                            </div>
                            <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tighter uppercase leading-none">
                                NUESTROS SERVICIOS
                            </h1>
                        </div>

                        <div className="divide-y divide-white/30">
                            {SERVICES.map((srv, idx) => {
                                const isSelected = selected === idx;
                                return (
                                    <button
                                        key={srv.id}
                                        onClick={() => setSelected(idx)}
                                        className={`w-full text-left p-6 transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                                            isSelected
                                                ? "bg-white text-slate-950"
                                                : "bg-slate-950/20 text-white hover:bg-white/10"
                                        }`}
                                    >
                                        <div>
                      <span
                          className={`font-mono text-xs font-bold block ${
                              isSelected ? "text-slate-500" : "text-white/60"
                          }`}
                      >
                        [{srv.number}] {srv.code}
                      </span>
                                            <span className="mt-1 text-base sm:text-lg font-extrabold uppercase tracking-tight block">
                        {srv.title}
                      </span>
                                        </div>
                                        <span className="font-mono text-lg font-bold shrink-0">→</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div className="lg:col-span-7 bg-slate-950/30 flex flex-col justify-between divide-y divide-white/30">
                        <div className="p-8 md:p-12">
                            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-white/75 mb-4">
                                <span>// ESPECIFICACIÓN DE SERVICIO</span>
                                <span className="border border-white/30 px-2.5 py-1 text-white">
                  {currentService.code}
                </span>
                            </div>

                            <h2 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase leading-[0.98]">
                                {currentService.title}
                            </h2>

                            <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed">
                                {currentService.description}
                            </p>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 border border-white/30 divide-y sm:divide-y-0 sm:divide-x divide-white/30 bg-slate-950/25">
                                <div className="divide-y divide-white/30">
                                    {currentService.features.slice(0, 2).map((feat, i) => (
                                        <div key={feat} className="p-4 flex items-start gap-3">
                      <span className="font-mono text-xs font-bold bg-white text-slate-950 px-1.5 py-0.5 shrink-0">
                        0{i + 1}
                      </span>
                                            <span className="text-sm font-medium text-white">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="divide-y divide-white/30">
                                    {currentService.features.slice(2, 4).map((feat, i) => (
                                        <div key={feat} className="p-4 flex items-start gap-3">
                      <span className="font-mono text-xs font-bold bg-white text-slate-950 px-1.5 py-0.5 shrink-0">
                        0{i + 3}
                      </span>
                                            <span className="text-sm font-medium text-white">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-8 md:px-12 flex flex-wrap items-center justify-between gap-6">
                            <div className="font-mono">
                                <span className="block text-xs text-white/70">MODALIDAD DE ENTREGA</span>
                                <strong className="text-sm sm:text-base uppercase text-white">
                                    {currentService.deliverable}
                                </strong>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                <Button href="/contacto" variant="solid-white">
                                    Cotizar este servicio →
                                </Button>
                                <Button href="/proyectos" variant="outline-white">
                                    Ver proyectos
                                </Button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}