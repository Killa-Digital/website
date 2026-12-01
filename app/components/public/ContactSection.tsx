
"use client";

import {
    Suspense,
    useRef,
    useState,
    type FormEvent,
} from "react";
import { useSearchParams } from "next/navigation";

/* ──────────────────────────────────────
   SERVICIOS
────────────────────────────────────── */

const SERVICES = [
    {
        id: "web",
        title: "Desarrollo web",
        description: "Páginas y landing pages",
        color: "#4338CA",
        aliases: [
            "web",
            "desarrollo web",
            "páginas web",
            "página web",
        ],
    },
    {
        id: "sistema",
        title: "Sistemas web",
        description: "Software a medida",
        color: "#0369A1",
        aliases: [
            "sistema",
            "sistemas",
            "sistemas web",
            "sistema web",
        ],
    },
    {
        id: "ecommerce",
        title: "Tiendas online",
        description: "Comercio electrónico",
        color: "#C2410C",
        aliases: [
            "ecommerce",
            "e-commerce",
            "tiendas online",
            "tienda online",
        ],
    },
    {
        id: "biometricos",
        title: "Control de asistencia",
        description: "Tecnología biométrica",
        color: "#0F766E",
        aliases: [
            "biometricos",
            "biométricos",
            "control de asistencia",
            "asistencia biométrica",
            "sistema de asistencia",
        ],
    },
    {
        id: "otro",
        title: "Tengo otra idea",
        description: "Encontremos una solución",
        color: "#64748B",
        aliases: [
            "otro",
            "otra idea",
            "tengo otra idea",
        ],
    },
] as const;

type ServiceId = (typeof SERVICES)[number]["id"];

type IconName =
    | ServiceId
    | "arrow"
    | "check"
    | "location"
    | "clock"
    | "message";

type SubmitStatus =
    | "idle"
    | "loading"
    | "success"
    | "error";

/* ──────────────────────────────────────
   ESTILOS Y ANIMACIONES
────────────────────────────────────── */

const CSS = `
    @keyframes ct-enter {
        from {
            opacity: 0;
            transform: translate3d(0, 22px, 0);
        }

        to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
        }
    }

    @keyframes ct-morph {
        0%, 100% {
            border-radius: 42% 58% 65% 35%;
            transform: rotate(15deg) scale(1);
        }

        50% {
            border-radius: 65% 35% 42% 58%;
            transform: rotate(35deg) scale(1.08);
        }
    }

    @keyframes ct-float {
        0%, 100% {
            transform: translateY(0);
        }

        50% {
            transform: translateY(-12px);
        }
    }

    .ct-enter {
        animation: ct-enter .8s
            cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .ct-morph {
        animation: ct-morph 18s ease-in-out infinite;
    }

    .ct-float {
        animation: ct-float 7s ease-in-out infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        .ct-enter,
        .ct-morph,
        .ct-float {
            animation: none !important;
        }
    }
`;

const inputClass = `
    w-full rounded-xl
    border border-slate-200
    bg-slate-50
    px-4 py-3.5
    text-sm text-slate-900
    placeholder:text-slate-400
    outline-none
    transition-all duration-200
    hover:border-slate-300
    focus:border-emerald-500
    focus:bg-white
    focus:ring-4
    focus:ring-emerald-500/10
    disabled:opacity-60
`;

const labelClass = `
    mb-2 block
    text-sm font-semibold
    text-slate-700
`;

/* ──────────────────────────────────────
   ICONOS
────────────────────────────────────── */

function Icon({
                  name,
                  className = "h-5 w-5",
              }: {
    name: IconName;
    className?: string;
}) {
    const paths: Record<IconName, React.ReactNode> = {
        web: (
            <>
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
            </>
        ),

        sistema: (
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

        otro: (
            <>
                <path d="M12 3v18M3 12h18" />
                <circle cx="12" cy="12" r="9" />
            </>
        ),

        arrow: (
            <path d="M7 17 17 7M7 7h10v10" />
        ),

        check: (
            <path d="m5 12 4 4L19 6" />
        ),

        location: (
            <>
                <path d="M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
            </>
        ),

        clock: (
            <>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </>
        ),

        message: (
            <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2-4a8.5 8.5 0 1 1 15-4.5Z" />
        ),
    };

    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            {paths[name]}
        </svg>
    );
}

/* ──────────────────────────────────────
   FONDO AMBIENTAL
────────────────────────────────────── */

function ContactBackground() {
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
                    ct-morph
                    absolute -right-48 -top-64
                    h-[650px] w-[650px]
                    bg-emerald-400/25
                    lg:h-[850px] lg:w-[850px]
                "
            />

            <div
                className="
                    absolute -bottom-64 -left-48
                    h-[600px] w-[600px]
                    rotate-12 rounded-[38%]
                    bg-emerald-950/25
                "
            />

            <div
                className="
                    absolute right-0 top-0
                    h-[500px] w-[500px]
                    rounded-full bg-lime-300/10
                    blur-[140px]
                "
            />

            <div
                className="
                    absolute -left-24 top-1/3
                    h-96 w-96 rounded-full
                    bg-white/[0.06] blur-[100px]
                "
            />

            <div
                className="
                    absolute inset-0
                    opacity-[0.04]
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
                        "linear-gradient(to right, black, transparent)",
                }}
            />

            <div
                className="
                    absolute -right-40 -top-40
                    h-[500px] w-[500px]
                    rounded-full border border-white/10
                "
            />

            <div
                className="
                    absolute -right-28 -top-28
                    h-[400px] w-[400px]
                    rounded-full border border-white/10
                "
            />
        </div>
    );
}

/* ──────────────────────────────────────
   INTRODUCCIÓN
────────────────────────────────────── */

const STEPS = [
    {
        title: "Escuchamos tu idea",
        description:
            "Conocemos tu negocio y lo que quieres conseguir.",
    },
    {
        title: "Encontramos la solución",
        description:
            "Definimos qué tecnología se adapta mejor a ti.",
    },
    {
        title: "Hacemos una propuesta",
        description:
            "Recibes una cotización clara y personalizada.",
    },
];

function ContactIntro() {
    return (
        <div className="ct-enter relative">
            <div
                className="
                    mb-6 inline-flex items-center gap-2
                    rounded-full border border-white/20
                    bg-white/10 px-4 py-2
                    backdrop-blur-md
                "
            >
                <span className="h-2 w-2 rounded-full bg-lime-300" />

                <span
                    className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.2em]
                    "
                >
                    Hablemos de tu proyecto
                </span>
            </div>

            <h1
                className="
                    max-w-2xl
                    text-[clamp(2.8rem,5.1vw,5.5rem)]
                    font-bold leading-[1.02]
                    tracking-[-0.05em]
                "
            >
                Las grandes ideas empiezan{" "}

                <span className="text-[#D9F99D]">
                    con un hola.
                </span>
            </h1>

            <p
                className="
                    mt-6 max-w-lg
                    text-base leading-relaxed
                    text-white/85
                    lg:text-lg
                "
            >
                Cuéntanos qué tienes en mente. Nosotros
                te ayudaremos a convertirlo en una
                solución digital que realmente aporte
                valor a tu negocio.
            </p>

            {/* Proceso de contacto */}

            <div className="mt-9 space-y-5">
                {STEPS.map((step, index) => (
                    <div
                        key={step.title}
                        className="flex items-start gap-4"
                    >
                        <span
                            className="
                                flex h-10 w-10 shrink-0
                                items-center justify-center
                                rounded-full
                                border border-white/20
                                bg-white/10
                                text-xs font-semibold
                                text-[#D9F99D]
                            "
                        >
                            {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                            <h2 className="font-semibold">
                                {step.title}
                            </h2>

                            <p
                                className="
                                    mt-1 text-sm leading-relaxed
                                    text-white/70
                                "
                            >
                                {step.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Información adicional */}

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
                <div
                    className="
                        rounded-2xl
                        border border-white/15
                        bg-white/[0.07]
                        p-4 backdrop-blur-md
                    "
                >
                    <Icon
                        name="location"
                        className="mb-3 h-5 w-5 text-[#D9F99D]"
                    />

                    <p className="text-xs text-white/70">
                        Estamos en
                    </p>

                    <p className="mt-1 font-semibold">
                        Lima, Perú
                    </p>

                    <p className="mt-1 text-xs text-white/65">
                        Atención remota
                    </p>
                </div>

                <div
                    className="
                        rounded-2xl
                        border border-white/15
                        bg-white/[0.07]
                        p-4 backdrop-blur-md
                    "
                >
                    <Icon
                        name="clock"
                        className="mb-3 h-5 w-5 text-[#D9F99D]"
                    />

                    <p className="text-xs text-white/70">
                        Tiempo de respuesta
                    </p>

                    <p className="mt-1 font-semibold">
                        Menos de 24 horas
                    </p>

                    <p className="mt-1 text-xs text-white/65">
                        Días hábiles
                    </p>
                </div>
            </div>
        </div>
    );
}

/* ──────────────────────────────────────
   CONFIRMACIÓN DE ENVÍO
────────────────────────────────────── */

function SuccessMessage({
                            onReset,
                        }: {
    onReset: () => void;
}) {
    return (
        <div
            role="status"
            className="
                ct-enter flex min-h-[500px]
                flex-col items-center justify-center
                px-3 py-10 text-center
            "
        >
            <div
                className="
                    relative mb-8 flex
                    h-28 w-28 items-center justify-center
                "
            >
                <div
                    aria-hidden="true"
                    className="
                        absolute inset-0
                        rounded-full bg-emerald-100
                    "
                />

                <div
                    aria-hidden="true"
                    className="
                        absolute inset-3 rounded-full
                        border border-emerald-200
                    "
                />

                <div
                    className="
                        ct-float relative flex h-16 w-16
                        items-center justify-center
                        rounded-full bg-emerald-600
                        text-white
                        shadow-lg shadow-emerald-600/20
                    "
                >
                    <Icon
                        name="check"
                        className="h-8 w-8"
                    />
                </div>
            </div>

            <span
                className="
                    rounded-full bg-emerald-50
                    px-4 py-2 text-xs font-semibold
                    text-emerald-700
                "
            >
                Solicitud enviada correctamente
            </span>

            <h2
                className="
                    mt-5 text-3xl font-bold
                    tracking-tight text-slate-900
                    sm:text-4xl
                "
            >
                ¡Gracias por escribirnos!
            </h2>

            <p
                className="
                    mt-4 max-w-sm
                    text-sm leading-relaxed text-slate-500
                    sm:text-base
                "
            >
                Hemos recibido tu solicitud.
                Nuestro equipo revisará tu idea y se
                pondrá en contacto contigo para dar
                el siguiente paso.
            </p>

            <button
                type="button"
                onClick={onReset}
                className="
                    mt-8 inline-flex cursor-pointer
                    items-center gap-3 rounded-full
                    bg-emerald-700 px-6 py-3
                    text-sm font-semibold text-white
                    transition-colors
                    hover:bg-emerald-800
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-emerald-700
                "
            >
                Enviar otra solicitud
                <Icon name="arrow" className="h-4 w-4" />
            </button>
        </div>
    );
}

/* ──────────────────────────────────────
   FORMULARIO
────────────────────────────────────── */

function ContactForm({
                         initialService = "",
                     }: {
    initialService?: ServiceId | "";
}) {
    const [selected, setSelected] =
        useState<ServiceId | "">(initialService);

    const [status, setStatus] =
        useState<SubmitStatus>("idle");

    const [error, setError] = useState("");

    const submittingRef = useRef(false);

    const loading = status === "loading";

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (submittingRef.current) return;

        const formData = new FormData(event.currentTarget);

        if (!selected) {
            setError("Selecciona el tipo de proyecto.");
            setStatus("error");
            return;
        }

        const payload = {
            cliente: String(
                formData.get("cliente") ?? ""
            ).trim(),

            correo: String(
                formData.get("correo") ?? ""
            ).trim(),

            telefono: String(
                formData.get("telefono") ?? ""
            ).trim(),

            tipo: selected,

            detalles: String(
                formData.get("detalles") ?? ""
            ).trim(),
        };

        if (
            !payload.cliente ||
            !payload.correo ||
            !payload.telefono ||
            !payload.detalles
        ) {
            setError(
                "Completa todos los campos requeridos."
            );
            setStatus("error");
            return;
        }

        submittingRef.current = true;
        setStatus("loading");
        setError("");

        try {
            const response = await fetch("/api/pedidos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error("No se pudo enviar la solicitud.");
            }

            setStatus("success");
        } catch {
            setStatus("error");

            setError(
                "No pudimos enviar tu solicitud. " +
                "Por favor, inténtalo nuevamente."
            );
        } finally {
            submittingRef.current = false;
        }
    };

    const reset = () => {
        setSelected(initialService);
        setError("");
        setStatus("idle");
    };

    return (
        <div
            className="
                ct-enter relative
                rounded-[28px] bg-white
                p-5 text-slate-900
                shadow-[0_25px_80px_rgba(0,0,0,0.15)]
                sm:rounded-[36px] sm:p-8
                xl:p-10
            "
            style={{ animationDelay: "0.12s" }}
        >
            {status === "success" ? (
                <SuccessMessage onReset={reset} />
            ) : (
                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    aria-busy={loading}
                >
                    {/* Encabezado */}

                    <div>
                        <div
                            className="
                                mb-4 flex h-11 w-11
                                items-center justify-center
                                rounded-2xl bg-emerald-50
                                text-emerald-700
                            "
                        >
                            <Icon
                                name="message"
                                className="h-6 w-6"
                            />
                        </div>

                        <h2
                            className="
                                text-2xl font-bold
                                tracking-tight
                                sm:text-3xl
                            "
                        >
                            Cuéntanos tu proyecto.
                        </h2>

                        <p
                            className="
                                mt-2 text-sm
                                leading-relaxed text-slate-500
                            "
                        >
                            Completa estos datos y demos
                            el primer paso juntos.
                        </p>
                    </div>

                    {/* Selección de servicio */}

                    <fieldset disabled={loading}>
                        <legend className={labelClass}>
                            ¿Qué necesitas?
                            <span className="ml-1 text-emerald-600">
                                *
                            </span>
                        </legend>

                        <div
                            className="
                                grid grid-cols-1 gap-2
                                sm:grid-cols-2
                            "
                        >
                            {SERVICES.map((service) => {
                                const active =
                                    selected === service.id;

                                return (
                                    <label
                                        key={service.id}
                                        className={`
                                            relative flex
                                            cursor-pointer
                                            items-center gap-3
                                            rounded-xl border
                                            p-3
                                            transition-all duration-200
                                            has-[:focus-visible]:ring-2
                                            has-[:focus-visible]:ring-emerald-500
                                            ${
                                            service.id === "otro"
                                                ? "sm:col-span-2"
                                                : ""
                                        }
                                            ${
                                            active
                                                ? "border-emerald-500 bg-emerald-50/70"
                                                : "border-slate-200 bg-white hover:bg-slate-50"
                                        }
                                            ${
                                            loading
                                                ? "cursor-not-allowed opacity-60"
                                                : ""
                                        }
                                        `}
                                    >
                                        <input
                                            type="radio"
                                            name="tipo"
                                            value={service.id}
                                            checked={active}
                                            required
                                            onChange={() =>
                                                setSelected(service.id)
                                            }
                                            className="sr-only"
                                        />

                                        <span
                                            className="
                                                flex h-10 w-10
                                                shrink-0 items-center
                                                justify-center rounded-xl
                                            "
                                            style={{
                                                color: service.color,
                                                backgroundColor:
                                                    `${service.color}12`,
                                            }}
                                        >
                                            <Icon
                                                name={service.id}
                                            />
                                        </span>

                                        <span className="min-w-0 flex-1">
                                            <span
                                                className="
                                                    block text-xs
                                                    font-semibold
                                                    leading-snug
                                                    text-slate-800
                                                    sm:text-sm
                                                "
                                            >
                                                {service.title}
                                            </span>

                                            <span
                                                className="
                                                    mt-0.5 block
                                                    text-[11px]
                                                    leading-snug
                                                    text-slate-500
                                                "
                                            >
                                                {service.description}
                                            </span>
                                        </span>

                                        <span
                                            aria-hidden="true"
                                            className={`
                                                flex h-[18px] w-[18px]
                                                shrink-0 items-center
                                                justify-center
                                                rounded-full border
                                                transition-colors
                                                ${
                                                active
                                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                                    : "border-slate-300"
                                            }
                                            `}
                                        >
                                            {active && (
                                                <Icon
                                                    name="check"
                                                    className="h-3 w-3"
                                                />
                                            )}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    </fieldset>

                    <div className="h-px bg-slate-100" />

                    {/* Información personal */}

                    <fieldset
                        disabled={loading}
                        className="space-y-5"
                    >
                        <legend className="sr-only">
                            Tus datos de contacto
                        </legend>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="cliente"
                                    className={labelClass}
                                >
                                    Nombre o empresa *
                                </label>

                                <input
                                    id="cliente"
                                    name="cliente"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    maxLength={120}
                                    placeholder="Tu nombre o empresa"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="correo"
                                    className={labelClass}
                                >
                                    Correo electrónico *
                                </label>

                                <input
                                    id="correo"
                                    name="correo"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    maxLength={254}
                                    placeholder="hola@empresa.com"
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="telefono"
                                className={labelClass}
                            >
                                Teléfono / WhatsApp *
                            </label>

                            <input
                                id="telefono"
                                name="telefono"
                                type="tel"
                                autoComplete="tel"
                                required
                                maxLength={30}
                                placeholder="+51 999 999 999"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="detalles"
                                className={labelClass}
                            >
                                Cuéntanos un poco más *
                            </label>

                            <textarea
                                id="detalles"
                                name="detalles"
                                rows={4}
                                required
                                maxLength={3000}
                                placeholder="¿Qué tienes en mente? Cuéntanos sobre tu negocio y lo que te gustaría conseguir..."
                                className={`
                                    ${inputClass}
                                    min-h-[110px] resize-y
                                `}
                            />
                        </div>
                    </fieldset>

                    {/* Errores */}

                    {status === "error" && (
                        <div
                            role="alert"
                            className="
                                rounded-xl border
                                border-red-200 bg-red-50
                                px-4 py-3
                                text-sm text-red-700
                            "
                        >
                            {error}
                        </div>
                    )}

                    {/* Enviar solicitud */}

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                group flex w-full
                                cursor-pointer items-center
                                justify-between gap-3
                                rounded-full bg-emerald-700
                                py-3 pl-6 pr-3
                                text-sm font-semibold text-white
                                transition-all duration-300
                                hover:bg-emerald-800
                                hover:shadow-lg
                                hover:shadow-emerald-700/15
                                disabled:cursor-not-allowed
                                disabled:opacity-70
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-emerald-700
                            "
                        >
                            <span className="flex-1 text-center">
                                {loading
                                    ? "Enviando solicitud..."
                                    : "Enviar mi solicitud"}
                            </span>

                            <span
                                className="
                                    flex h-9 w-9 shrink-0
                                    items-center justify-center
                                    rounded-full bg-white/15
                                "
                            >
                                {loading ? (
                                    <span
                                        aria-hidden="true"
                                        className="
                                            h-4 w-4
                                            animate-spin
                                            rounded-full
                                            border-2 border-white/30
                                            border-t-white
                                            motion-reduce:animate-none
                                        "
                                    />
                                ) : (
                                    <Icon
                                        name="arrow"
                                        className="
                                            h-4 w-4
                                            transition-transform
                                            duration-300
                                            group-hover:rotate-12
                                        "
                                    />
                                )}
                            </span>
                        </button>

                        <p
                            className="
                                mt-3 text-center
                                text-xs text-slate-500
                            "
                        >
                            Sin compromiso. Empecemos conversando.
                        </p>
                    </div>
                </form>
            )}
        </div>
    );
}

/* ──────────────────────────────────────
   SERVICIO DESDE LA URL
────────────────────────────────────── */

function ContactFormWithQuery() {
    const searchParams = useSearchParams();

    const project = (
        searchParams.get("proyecto") ?? ""
    )
        .trim()
        .toLowerCase();

    const service = SERVICES.find((item) =>
        item.aliases.some((alias) => alias === project)
    );

    return (
        <ContactForm
            key={project}
            initialService={service?.id ?? ""}
        />
    );
}

/* ──────────────────────────────────────
   ESTADO DE CARGA
────────────────────────────────────── */

function FormSkeleton() {
    return (
        <div
            role="status"
            className="
                min-h-[600px] rounded-[32px]
                bg-white p-8 text-slate-500
            "
        >
            <span className="sr-only">
                Cargando formulario de contacto
            </span>

            <div
                aria-hidden="true"
                className="
                    animate-pulse space-y-6
                    motion-reduce:animate-none
                "
            >
                <div className="h-10 w-10 rounded-xl bg-slate-100" />

                <div className="h-7 w-2/3 rounded-lg bg-slate-100" />

                <div className="grid grid-cols-2 gap-3">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-16 rounded-xl bg-slate-100"
                        />
                    ))}
                </div>

                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-24 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-full bg-slate-100" />
            </div>
        </div>
    );
}

/* ──────────────────────────────────────
   COMPONENTE PRINCIPAL
────────────────────────────────────── */

export function ContactSection() {
    return (
        <section
            className="
                relative isolate min-h-dvh
                w-full overflow-hidden
                bg-[#047857] text-white
            "
        >
            <style>{CSS}</style>

            <ContactBackground />

            <div
                className="
                    relative z-10 mx-auto
                    flex min-h-dvh max-w-[1600px]
                    flex-col justify-center
                    px-5 pb-28 pt-28
                    sm:px-8
                    lg:px-14 lg:py-28
                    xl:px-20 xl:py-32
                    2xl:px-24
                "
            >
                <div
                    className="
                        grid items-center gap-10
                        lg:grid-cols-[0.9fr_1.1fr]
                        lg:gap-12
                        xl:gap-20
                    "
                >
                    <ContactIntro />

                    <Suspense fallback={<FormSkeleton />}>
                        <ContactFormWithQuery />
                    </Suspense>
                </div>
            </div>
        </section>
    );
}
