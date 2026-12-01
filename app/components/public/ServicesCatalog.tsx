
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

/* ──────────────────────────────────────
   TIPOS
────────────────────────────────────── */

type ServiceId =
    | "web"
    | "sistemas"
    | "ecommerce"
    | "biometricos";

type ServiceVisual = {
    src: string;
    alt: string;
    className: string;
    delay: number;
};

type Service = {
    id: ServiceId;
    name: string;
    label: string;
    title: string;
    accent: string;
    description: string;
    features: {
        title: string;
        description: string;
    }[];
    benefit: string;
    bg: string;
    color: string;
    shape: string;
    visuals: ServiceVisual[];
};

/* ──────────────────────────────────────
   CATÁLOGO DE SERVICIOS
────────────────────────────────────── */

const SERVICES: Service[] = [
    {
        id: "web",
        name: "Desarrollo web",
        label: "Tu presencia digital",
        title: "Tu marca merece",
        accent: "ser encontrada.",
        description:
            "Creamos páginas web modernas, rápidas y diseñadas para representar tu marca, generar confianza y convertir visitantes en nuevos clientes.",
        features: [
            {
                title: "Diseño personalizado",
                description: "Una web que refleja la identidad de tu negocio.",
            },
            {
                title: "Adaptable a cualquier pantalla",
                description: "Una excelente experiencia desde cualquier dispositivo.",
            },
            {
                title: "Visibilidad en Google",
                description: "Preparada para mejorar tu presencia en buscadores.",
            },
            {
                title: "Conecta con tus clientes",
                description: "Formularios, WhatsApp y canales de contacto.",
            },
        ],
        benefit: "Tu negocio disponible para el mundo, las 24 horas.",
        bg: "#4338CA",
        color: "#C7D2FE",
        shape: "#6366F1",
        visuals: [
            {
                src: "/showcase/web/browser.webp",
                alt: "Diseño de una página web corporativa",
                className: "left-0 top-[5%] z-10 w-[92%]",
                delay: 0,
            },
            {
                src: "/showcase/web/responsive.webp",
                alt: "Página web adaptada a dispositivos móviles",
                className: "bottom-0 right-0 z-20 w-[36%]",
                delay: -2,
            },
        ],
    },
    {
        id: "sistemas",
        name: "Sistemas web",
        label: "Digitaliza tus operaciones",
        title: "Menos tareas.",
        accent: "Más control.",
        description:
            "Desarrollamos sistemas personalizados que centralizan tus operaciones, automatizan procesos y te ayudan a tomar mejores decisiones desde un solo lugar.",
        features: [
            {
                title: "Gestión centralizada",
                description: "Organiza clientes, productos, pedidos e inventarios.",
            },
            {
                title: "Automatización de procesos",
                description: "Reduce las tareas repetitivas de tu equipo.",
            },
            {
                title: "Usuarios y permisos",
                description: "Controla quién puede acceder a cada función.",
            },
            {
                title: "Reportes inteligentes",
                description: "Consulta información clave para tomar decisiones.",
            },
        ],
        benefit: "Un sistema que se adapta a tu negocio, no al revés.",
        bg: "#0369A1",
        color: "#BAE6FD",
        shape: "#0EA5E9",
        visuals: [
            {
                src: "/showcase/sistemas/dashboard.webp",
                alt: "Panel de administración empresarial",
                className: "left-0 top-[8%] z-10 w-[94%]",
                delay: 0,
            },
            {
                src: "/showcase/sistemas/analytics.webp",
                alt: "Reportes y estadísticas de ventas",
                className: "right-0 top-0 z-20 w-[42%]",
                delay: -2,
            },
            {
                src: "/showcase/sistemas/inventory.webp",
                alt: "Sistema de gestión de inventarios",
                className: "bottom-0 left-0 z-30 w-[48%]",
                delay: -4,
            },
        ],
    },
    {
        id: "ecommerce",
        name: "Tiendas online",
        label: "Lleva tus ventas más lejos",
        title: "Tu tienda.",
        accent: "Siempre abierta.",
        description:
            "Transformamos tu negocio en una tienda digital donde tus clientes pueden descubrir productos, realizar compras y pagar de forma sencilla desde cualquier lugar.",
        features: [
            {
                title: "Catálogo de productos",
                description: "Organiza y presenta tus productos de forma atractiva.",
            },
            {
                title: "Experiencia de compra",
                description: "Un carrito intuitivo y un proceso de compra sencillo.",
            },
            {
                title: "Métodos de pago",
                description: "Integraciones según las necesidades de tu tienda.",
            },
            {
                title: "Gestión de pedidos",
                description: "Administra ventas, inventario y estados de entrega.",
            },
        ],
        benefit: "Más oportunidades de venta, sin importar la hora.",
        bg: "#C2410C",
        color: "#FFEDD5",
        shape: "#F97316",
        visuals: [
            {
                src: "/showcase/ecommerce/store.webp",
                alt: "Tienda virtual personalizada",
                className: "left-0 top-[4%] z-10 w-[94%]",
                delay: 0,
            },
            {
                src: "/showcase/ecommerce/products.webp",
                alt: "Catálogo digital de productos",
                className: "bottom-[2%] left-0 z-20 w-[48%]",
                delay: -2,
            },
            {
                src: "/showcase/ecommerce/shopping-bag.webp",
                alt: "Compras por internet",
                className: "bottom-0 right-0 z-30 w-[31%]",
                delay: -4,
            },
        ],
    },
    {
        id: "biometricos",
        name: "Control de asistencia",
        label: "Asistencia inteligente",
        title: "Una mirada.",
        accent: "Todo registrado.",
        description:
            "Moderniza la gestión de asistencia de tu equipo mediante dispositivos biométricos y una plataforma que centraliza los registros de entrada y salida de tus colaboradores.",
        features: [
            {
                title: "Reconocimiento facial",
                description: "Identificación de colaboradores sin contacto físico.",
            },
            {
                title: "Reconocimiento de palma",
                description: "Identificación biométrica con equipos compatibles.",
            },
            {
                title: "Control de horarios",
                description: "Gestiona entradas, salidas y tardanzas.",
            },
            {
                title: "Reportes de asistencia",
                description: "Consulta y exporta los registros de tu equipo.",
            },
        ],
        benefit: "Menos registros manuales. Más tiempo para tu equipo.",
        bg: "#0F766E",
        color: "#CCFBF1",
        shape: "#14B8A6",
        visuals: [
            {
                src: "/showcase/biometricos/device.webp",
                alt: "Terminal biométrico de reconocimiento facial",
                className: "left-[15%] top-0 z-10 w-[66%]",
                delay: 0,
            },
            {
                src: "/showcase/biometricos/attendance.webp",
                alt: "Panel de gestión de asistencia de empleados",
                className: "bottom-0 right-0 z-20 w-[52%]",
                delay: -2,
            },
        ],
    },
];

/* ──────────────────────────────────────
   ANIMACIONES
────────────────────────────────────── */

const CSS = `
    @keyframes sc-enter {
        from {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
        }

        to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
        }
    }

    @keyframes sc-float {
        0%, 100% {
            transform: translate3d(0, 0, 0);
        }

        50% {
            transform: translate3d(0, -14px, 0);
        }
    }

    @keyframes sc-orbit {
        from {
            transform: rotate(0deg);
        }

        to {
            transform: rotate(360deg);
        }
    }

    .sc-enter {
        animation: sc-enter .65s
            cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .sc-float {
        animation-name: sc-float;
        animation-duration: 7s;
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
    }

    .sc-orbit {
        animation: sc-orbit 90s linear infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        .sc-enter,
        .sc-float,
        .sc-orbit {
            animation: none !important;
        }
    }
`;

function ArrowIcon({
                       className = "",
                   }: {
    className?: string;
}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M7 17 17 7M7 7h10v10" />
        </svg>
    );
}

function CheckIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
        >
            <path d="m5 12 4 4L19 6" />
        </svg>
    );
}

function ServiceIcon({
                         id,
                         className = "h-6 w-6",
                     }: {
    id: ServiceId;
    className?: string;
}) {
    const paths: Record<ServiceId, React.ReactNode> = {
        web: (
            <>
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
            </>
        ),
        sistemas: (
            <>
                <rect x="3" y="3" width="7" height="7" rx="2" />
                <rect x="14" y="3" width="7" height="7" rx="2" />
                <rect x="3" y="14" width="7" height="7" rx="2" />
                <rect x="14" y="14" width="7" height="7" rx="2" />
            </>
        ),
        ecommerce: (
            <>
                <path d="M4 7h16l1 14H3L4 7Z" />
                <path d="M9 9V6a3 3 0 0 1 6 0v3" />
            </>
        ),
        biometricos: (
            <>
                <path d="M3 8V5a2 2 0 0 1 2-2h3" />
                <path d="M16 3h3a2 2 0 0 1 2 2v3" />
                <path d="M21 16v3a2 2 0 0 1-2 2h-3" />
                <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
                <path d="M9 9h.01M15 9h.01" />
                <path d="M12 10v3h-1M8 16q4 3 8 0" />
            </>
        ),
    };

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {paths[id]}
        </svg>
    );
}


function ServiceBackground({
                               selected,
                           }: {
    selected: number;
}) {
    return (
        <div
            aria-hidden="true"
            className="
                pointer-events-none
                absolute inset-0 z-0
                overflow-hidden
            "
        >
            <div
                className="
                    absolute -right-[12%] -top-[20%]
                    h-[650px] w-[650px]
                    bg-[var(--service-shape)] opacity-40
                    transition-all duration-1000
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-reduce:transition-none
                "
                style={{
                    borderRadius: [
                        "42% 58% 65% 35%",
                        "65% 35% 42% 58%",
                        "35% 65% 58% 42%",
                        "58% 42% 35% 65%",
                    ][selected],
                    transform: `rotate(${selected * 35 + 20}deg)`,
                }}
            />
            <div
                className="
                    absolute -bottom-64 -left-48
                    h-[540px] w-[540px]
                    rounded-[38%] bg-black/10
                    transition-transform duration-1000
                    motion-reduce:transition-none
                "
                style={{
                    transform: `rotate(${selected * -25}deg)`,
                }}
            />
            <div
                className="
                    absolute -right-28 top-20
                    h-96 w-96 rounded-full
                    bg-white/10 blur-[120px]
                "
            />
            <div
                className="
                    absolute inset-0 opacity-[0.035]
                "
                style={{
                    backgroundImage: `
                        linear-gradient(
                            white 1px,
                            transparent 1px
                        ),
                        linear-gradient(
                            90deg,
                            white 1px,
                            transparent 1px
                        )
                    `,
                    backgroundSize: "64px 64px",
                    maskImage:
                        "linear-gradient(to left, black, transparent)",
                }}
            />
        </div>
    );
}

function ServiceArtwork({
                            service,
                        }: {
    service: Service;
}) {
    return (
        <div
            className="
                relative isolate mx-auto
                aspect-square w-full
                max-w-[330px]
                sm:max-w-[400px]
                lg:max-w-[460px]
                xl:max-w-[520px]
            "
        >
            <div
                aria-hidden="true"
                className="
                    absolute inset-[12%]
                    rounded-full bg-white/10
                    blur-[65px]
                "
            />

            <div
                aria-hidden="true"
                className="
                    absolute inset-[8%]
                    rounded-[38%]
                    bg-white/[0.08]
                    rotate-12
                "
            />

            <div
                aria-hidden="true"
                className="
                    sc-orbit absolute inset-[3%]
                    rounded-full
                    border border-dashed border-white/20
                "
            >
                <span
                    className="
                        absolute -top-1 left-1/2
                        h-2 w-2 rounded-full
                        bg-white/70
                    "
                />
            </div>

            <div
                aria-hidden="true"
                className="
                    absolute inset-[14%]
                    rounded-full
                    border border-white/10
                "
            />

            {service.visuals.map((visual) => (
                <div
                    key={visual.src}
                    className={`absolute ${visual.className}`}
                >
                    <div
                        className="sc-float"
                        style={{
                            animationDelay: `${visual.delay}s`,
                        }}
                    >
                        <Image
                            src={visual.src}
                            alt={visual.alt}
                            width={1100}
                            height={1100}
                            sizes="
                                (max-width: 640px) 90vw,
                                (max-width: 1023px) 400px,
                                520px
                            "
                            unoptimized={
                                process.env.NODE_ENV === "development"
                            }
                            draggable={false}
                            className="
                                pointer-events-none
                                h-auto w-full
                                select-none object-contain
                                drop-shadow-[0_20px_30px_rgba(0,0,0,0.18)]
                            "
                        />
                    </div>
                </div>
            ))}
        </div>
    );
}

/* ──────────────────────────────────────
   COMPONENTE PRINCIPAL
────────────────────────────────────── */

export function ServicesCatalog() {
    const [selected, setSelected] = useState(0);

    const current = SERVICES[selected];

    const theme = {
        "--service-bg": current.bg,
        "--service-accent": current.color,
        "--service-shape": current.shape,
    } as CSSProperties;

    return (
        <main
            style={theme}
            className="
                relative isolate min-h-dvh w-full
                overflow-hidden
                bg-[var(--service-bg)]
                text-white
                transition-colors duration-700
                ease-in-out
                motion-reduce:transition-none
            "
        >
            <style>{CSS}</style>

            <ServiceBackground selected={selected} />

            <div
                className="
                    relative z-10 mx-auto
                    flex min-h-dvh
                    max-w-[1600px] flex-col
                    justify-center
                    px-5 pb-28 pt-28
                    sm:px-8
                    lg:px-14 lg:pt-28
                    xl:px-20
                    2xl:px-24
                "
            >
                {/* ─────────────────────
                    INTRODUCCIÓN
                ───────────────────── */}

                <header className="mb-8 lg:mb-10">
                    <div
                        className="
                            mb-4 inline-flex items-center gap-2
                            rounded-full border border-white/20
                            bg-white/10 px-4 py-2
                            backdrop-blur-md
                        "
                    >
                        <span
                            className="
                                h-1.5 w-1.5 rounded-full
                                bg-[var(--service-accent)]
                                transition-colors duration-700
                            "
                        />

                        <span
                            className="
                                text-[10px] font-semibold
                                uppercase tracking-[0.2em]
                            "
                        >
                            Nuestras soluciones
                        </span>
                    </div>

                    <h1
                        className="
                            text-[clamp(2.2rem,4.5vw,4.5rem)]
                            font-bold leading-[1.04]
                            tracking-[-0.045em]
                        "
                    >
                        Tecnología para{" "}

                        <span
                            className="
                                text-[var(--service-accent)]
                                transition-colors duration-700
                            "
                        >
                            crecer.
                        </span>
                    </h1>

                    <p
                        className="
                            mt-3 max-w-2xl
                            text-sm leading-relaxed text-white/85
                            sm:text-base lg:text-lg
                        "
                    >
                        Soluciones digitales pensadas para simplificar,
                        potenciar y transformar tu negocio.
                    </p>
                </header>

                {/* ─────────────────────
                    SELECTOR DE SERVICIOS
                ───────────────────── */}

                <div
                    role="group"
                    aria-label="Seleccionar servicio"
                    className="
                        mb-5 grid grid-cols-2 gap-3
                        lg:grid-cols-4
                    "
                >
                    {SERVICES.map((service, index) => {
                        const active = selected === index;

                        return (
                            <button
                                key={service.id}
                                type="button"
                                aria-pressed={active}
                                aria-controls="service-details"
                                onClick={() => setSelected(index)}
                                style={{
                                    "--card-color": service.bg,
                                } as CSSProperties}
                                className={`
                                    group relative flex cursor-pointer
                                    items-center gap-3
                                    rounded-2xl border
                                    p-3 text-left
                                    transition-all duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-white
                                    motion-reduce:transition-none
                                    sm:p-4
                                    xl:gap-4 xl:p-5
                                    ${
                                    active
                                        ? "border-white bg-white text-slate-950 shadow-lg"
                                        : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                                }
                                `}
                            >
                                <span
                                    className={`
                                        flex h-10 w-10 shrink-0
                                        items-center justify-center
                                        rounded-xl
                                        transition-colors duration-300
                                        xl:h-12 xl:w-12
                                        ${
                                        active
                                            ? "bg-[var(--card-color)]/10 text-[var(--card-color)]"
                                            : "bg-white/10 text-white"
                                    }
                                    `}
                                >
                                    <ServiceIcon id={service.id} />
                                </span>

                                <span className="min-w-0 flex-1">
                                    <span
                                        className={`
                                            block text-[10px]
                                            font-medium tabular-nums
                                            ${
                                            active
                                                ? "text-slate-500"
                                                : "text-white/60"
                                        }
                                        `}
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span
                                        className="
                                            mt-0.5 block
                                            text-xs font-semibold
                                            leading-snug
                                            sm:text-sm
                                            xl:text-base
                                        "
                                    >
                                        {service.name}
                                    </span>
                                </span>

                                <ArrowIcon
                                    className={`
                                        hidden h-4 w-4 shrink-0
                                        transition-transform duration-300
                                        group-hover:-translate-y-0.5
                                        group-hover:translate-x-0.5
                                        xl:block
                                        ${
                                        active
                                            ? "text-[var(--card-color)]"
                                            : "text-white/50"
                                    }
                                    `}
                                />
                            </button>
                        );
                    })}
                </div>
                <section
                    id="service-details"
                    aria-labelledby="service-title"
                    className="
                        relative overflow-hidden
                        rounded-[28px]
                        border border-white/20
                        bg-black/10
                        shadow-[0_20px_70px_rgba(0,0,0,0.08)]
                        sm:rounded-[36px]
                    "
                >
                    <div
                        key={current.id}
                        className="
                            sc-enter grid items-center
                            gap-5 p-5
                            sm:p-8
                            lg:grid-cols-[1.15fr_0.85fr]
                            lg:gap-8 lg:p-10
                            xl:p-12
                        "
                    >
                        {/* Información */}

                        <div className="relative z-10">
                            <div
                                className="
                                    mb-5 flex flex-wrap
                                    items-center gap-3
                                "
                            >
                                <span
                                    className="
                                        text-xs font-medium
                                        tabular-nums text-white/55
                                    "
                                >
                                    {String(selected + 1).padStart(2, "0")}
                                    {" / "}
                                    {String(SERVICES.length).padStart(2, "0")}
                                </span>

                                <span className="h-px w-6 bg-white/30" />

                                <span
                                    className="
                                        text-[11px] font-semibold
                                        uppercase tracking-[0.15em]
                                        text-[var(--service-accent)]
                                    "
                                >
                                    {current.label}
                                </span>
                            </div>

                            <h2
                                id="service-title"
                                className="
                                    text-[clamp(2rem,3.8vw,4rem)]
                                    font-bold leading-[1.04]
                                    tracking-[-0.045em]
                                "
                            >
                                {current.title}

                                <span
                                    className="
                                        block
                                        text-[var(--service-accent)]
                                    "
                                >
                                    {current.accent}
                                </span>
                            </h2>

                            <p
                                className="
                                    mt-5 max-w-xl
                                    text-sm leading-relaxed
                                    text-white/85
                                    sm:text-base
                                "
                            >
                                {current.description}
                            </p>

                            {/* Beneficios */}

                            <div
                                className="
                                    mt-7 grid gap-3
                                    sm:grid-cols-2
                                "
                            >
                                {current.features.map((feature) => (
                                    <div
                                        key={feature.title}
                                        className="
                                            flex items-start gap-3
                                            rounded-2xl
                                            border border-white/10
                                            bg-white/[0.07]
                                            p-4
                                            transition-colors duration-300
                                            hover:bg-white/10
                                        "
                                    >
                                        <span
                                            className="
                                                mt-0.5 flex h-7 w-7
                                                shrink-0 items-center
                                                justify-center rounded-full
                                                bg-white/10
                                                text-[var(--service-accent)]
                                            "
                                        >
                                            <CheckIcon />
                                        </span>

                                        <div>
                                            <h3
                                                className="
                                                    text-sm font-semibold
                                                    leading-snug
                                                "
                                            >
                                                {feature.title}
                                            </h3>

                                            <p
                                                className="
                                                    mt-1 text-xs
                                                    leading-relaxed
                                                    text-white/70
                                                "
                                            >
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Acciones */}

                            <div
                                className="
                                    mt-7 flex flex-wrap
                                    items-center gap-3
                                "
                            >
                                <Link
                                    href={`/contacto?proyecto=${encodeURIComponent(current.name)}`}
                                    className="
                                        group inline-flex
                                        items-center justify-center
                                        gap-3 rounded-full
                                        bg-white py-3 pl-5 pr-3
                                        text-sm font-bold
                                        text-[var(--service-bg)]
                                        transition-all duration-300
                                        hover:-translate-y-0.5
                                        hover:shadow-lg
                                        focus-visible:outline-2
                                        focus-visible:outline-offset-4
                                        focus-visible:outline-white
                                        motion-reduce:transform-none
                                    "
                                >
                                    Cotizar este servicio

                                    <span
                                        className="
                                            flex h-7 w-7
                                            items-center justify-center
                                            rounded-full
                                            bg-[var(--service-bg)]
                                            text-white
                                        "
                                    >
                                        <ArrowIcon
                                            className="
                                                h-4 w-4
                                                transition-transform
                                                duration-300
                                                group-hover:rotate-12
                                            "
                                        />
                                    </span>
                                </Link>

                                <Link
                                    href="/proyectos"
                                    className="
                                        inline-flex items-center
                                        justify-center gap-2
                                        rounded-full
                                        border border-white/30
                                        px-5 py-3.5
                                        text-sm font-semibold
                                        transition-colors duration-300
                                        hover:bg-white/10
                                        focus-visible:outline-2
                                        focus-visible:outline-offset-4
                                        focus-visible:outline-white
                                    "
                                >
                                    Ver proyectos

                                    <ArrowIcon className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Imagen del servicio */}

                        <div className="relative">
                            <ServiceArtwork service={current} />

                            <p
                                className="
                                    mx-auto mt-3 max-w-sm
                                    text-center text-xs
                                    font-medium leading-relaxed
                                    text-white/75
                                    sm:text-sm
                                "
                            >
                                {current.benefit}
                            </p>
                        </div>
                    </div>
                </section>

                {/* ─────────────────────
                    CONTACTO COMPLEMENTARIO
                ───────────────────── */}

                <div
                    className="
                        mt-6 flex flex-col
                        items-center justify-between
                        gap-3 rounded-2xl
                        border border-white/10
                        bg-white/[0.06]
                        px-5 py-4
                        text-center
                        sm:flex-row sm:text-left
                    "
                >
                    <div>
                        <p className="text-sm font-semibold">
                            ¿No sabes qué solución necesitas?
                        </p>

                        <p className="mt-1 text-xs text-white/70">
                            Cuéntanos sobre tu negocio y te ayudaremos
                            a encontrar la mejor opción.
                        </p>
                    </div>

                    <Link
                        href="/contacto"
                        className="
                            group inline-flex shrink-0
                            items-center gap-2
                            rounded-full px-3 py-2
                            text-sm font-semibold
                            text-[var(--service-accent)]
                            transition-colors
                            hover:bg-white/10
                            focus-visible:outline-2
                            focus-visible:outline-white
                        "
                    >
                        Conversemos

                        <ArrowIcon
                            className="
                                h-4 w-4
                                transition-transform duration-300
                                group-hover:-translate-y-0.5
                                group-hover:translate-x-0.5
                            "
                        />
                    </Link>
                </div>
            </div>

            <p className="sr-only" aria-live="polite">
                Servicio seleccionado: {current.name}
            </p>
        </main>
    );
}
