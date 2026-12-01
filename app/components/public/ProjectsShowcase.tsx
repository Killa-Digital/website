
"use client";

import Image from "next/image";
import Link from "next/link";
import {
    useRef,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react";

type Category =
    | "web"
    | "sistemas"
    | "ecommerce"
    | "biometricos";

type ProjectImage = {
    src: string;
    alt: string;
    label: string;
};

type Project = {
    id: string;
    title: string;
    category: Category;
    status: "production" | "development" | "completed";
    description: string;
    features: string[];
    url: string | null;
    color: string;
    images: ProjectImage[];
};

const CATEGORIES: Record<Category, string> = {
    web: "Desarrollo web",
    sistemas: "Sistemas web",
    ecommerce: "Tiendas online",
    biometricos: "Control de asistencia",
};

const STATUS = {
    production: {
        label: "En producción",
        color: "bg-emerald-300",
    },
    development: {
        label: "En desarrollo",
        color: "bg-amber-300",
    },
    completed: {
        label: "Completado",
        color: "bg-sky-300",
    },
} as const;

const PROJECTS: Project[] = [
    {
        id: "im-shop",
        title: "IM SHOP",
        category: "ecommerce",
        status: "production",

        description:
            "Una plataforma de recargas digitales diseñada para ofrecer una experiencia de compra sencilla, agilizar la gestión de pedidos y centralizar las operaciones del negocio.",

        features: [
            "Catálogo de recargas digitales",
            "Integración con servicios externos",
            "Gestión y validación de pagos",
            "Notificaciones automáticas",
            "Panel administrativo privado",
            "Historial de pedidos",
        ],

        url: "https://www.imshop.games/",

        color: "#DC2626",

        images: [
            {
                src: "/projects/im-shop/home.webp",
                alt: "Página principal de IM SHOP",
                label: "Página principal",
            },
            {
                src: "/projects/im-shop/catalog.webp",
                alt: "Catálogo de productos de IM SHOP",
                label: "Catálogo de productos",
            },
            {
                src: "/projects/im-shop/checkout.webp",
                alt: "Proceso de compra de IM SHOP",
                label: "Proceso de compra",
            },
            {
                src: "/projects/im-shop/dashboard.webp",
                alt: "Panel administrativo de IM SHOP",
                label: "Panel administrativo",
            },
        ],
    },
];

const CSS = `
    @keyframes pj-enter {
        from {
            opacity: 0;
            transform: translate3d(0, 20px, 0);
        }

        to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
        }
    }

    @keyframes pj-image {
        from {
            opacity: 0;
            transform: scale(.985);
        }

        to {
            opacity: 1;
            transform: scale(1);
        }
    }

    @keyframes pj-morph {
        0%, 100% {
            border-radius: 42% 58% 65% 35%;
            transform: rotate(15deg);
        }

        50% {
            border-radius: 65% 35% 42% 58%;
            transform: rotate(35deg) scale(1.08);
        }
    }

    .pj-enter {
        animation: pj-enter .75s
            cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .pj-image {
        animation: pj-image .45s
            cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .pj-morph {
        animation: pj-morph 20s ease-in-out infinite;
    }

    .pj-dialog::backdrop {
        background: rgba(2, 6, 23, .88);
        backdrop-filter: blur(12px);
    }

    @media (prefers-reduced-motion: reduce) {
        .pj-enter,
        .pj-image,
        .pj-morph {
            animation: none !important;
        }
    }
`;

type IconName =
    | "arrow"
    | "left"
    | "right"
    | "check"
    | "expand"
    | "close"
    | "image"
    | "layers";

function Icon({
                  name,
                  className = "h-5 w-5",
              }: {
    name: IconName;
    className?: string;
}) {
    const paths: Record<IconName, ReactNode> = {
        arrow: (
            <path d="M7 17 17 7M7 7h10v10" />
        ),

        left: (
            <path d="m14 6-6 6 6 6" />
        ),

        right: (
            <path d="m10 6 6 6-6 6" />
        ),

        check: (
            <path d="m5 12 4 4L19 6" />
        ),

        expand: (
            <>
                <path d="M8 3H3v5M16 3h5v5" />
                <path d="M21 16v5h-5M3 16v5h5" />
            </>
        ),

        close: (
            <path d="m6 6 12 12M18 6 6 18" />
        ),

        image: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m3 17 6-6 4 4 3-3 5 5" />
            </>
        ),

        layers: (
            <>
                <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                <path d="m3 12 9 5 9-5" />
                <path d="m3 16 9 5 9-5" />
            </>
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

function ProjectsBackground() {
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
                    pj-morph absolute
                    -right-48 -top-64
                    h-[750px] w-[750px]
                    bg-sky-400/25
                    lg:h-[900px] lg:w-[900px]
                "
            />

            <div
                className="
                    absolute -bottom-64 -left-48
                    h-[600px] w-[600px]
                    rotate-12 rounded-[38%]
                    bg-sky-950/25
                "
            />

            <div
                className="
                    absolute right-0 top-20
                    h-[500px] w-[500px]
                    rounded-full bg-white/[0.08]
                    blur-[130px]
                "
            />

            <div
                className="absolute inset-0 opacity-[0.04]"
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

const galleryButton = `
    flex h-10 w-10 shrink-0 cursor-pointer
    items-center justify-center rounded-full
    border border-white/15 bg-slate-950/50
    text-white backdrop-blur-md
    transition-all duration-200
    hover:bg-white hover:text-slate-950
    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-white
`;

function ProjectScreenshot({
                               image,
                               className = "",
                               sizes,
                           }: {
    image: ProjectImage;
    className?: string;
    sizes: string;
}) {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div
                className="
                    absolute inset-0 flex
                    flex-col items-center justify-center
                    gap-2 bg-slate-900 p-4
                    text-center text-white/50
                "
            >
                <Icon name="image" className="h-7 w-7" />

                <span className="text-xs">
                    Imagen no disponible
                </span>
            </div>
        );
    }

    return (
        <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            unoptimized={
                process.env.NODE_ENV === "development"
            }
            onError={() => setFailed(true)}
            draggable={false}
            className={className}
        />
    );
}

/* ──────────────────────────────────────
   GALERÍA DE PROYECTO
────────────────────────────────────── */

function ProjectGallery({
                            project,
                        }: {
    project: Project;
}) {
    const [activeImage, setActiveImage] = useState(0);

    const dialogRef = useRef<HTMLDialogElement>(null);
    const expandRef = useRef<HTMLButtonElement>(null);

    const total = project.images.length;
    const current = project.images[activeImage];

    const changeImage = (direction: number) => {
        if (total <= 1) return;

        setActiveImage(
            (previous) =>
                (previous + direction + total) % total
        );
    };

    const openGallery = () => {
        dialogRef.current?.showModal();
    };

    const closeGallery = () => {
        dialogRef.current?.close();
    };

    return (
        <div className="min-w-0">
            <div
                className="
                    relative overflow-hidden
                    rounded-[24px]
                    border border-white/15
                    bg-slate-950/60
                    shadow-[0_20px_50px_rgba(0,0,0,0.15)]
                "
            >
                {/* Barra superior del navegador */}

                <div
                    className="
                        flex items-center gap-3
                        border-b border-white/10
                        bg-slate-900/80
                        px-4 py-3
                    "
                >
                    <div className="flex shrink-0 gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    </div>

                    <div
                        className="
                            min-w-0 flex-1 truncate
                            rounded-lg bg-white/[0.06]
                            px-3 py-1.5 text-center
                            text-[10px] text-white/55
                        "
                    >
                        {project.url
                            ? project.url.replace(
                                /^https?:\/\//,
                                ""
                            )
                            : project.title}
                    </div>

                    <Icon
                        name="layers"
                        className="h-4 w-4 shrink-0 text-white/40"
                    />
                </div>

                {/* Imagen principal */}

                <div
                    className="
                        relative isolate
                        aspect-[16/10] w-full
                        overflow-hidden bg-slate-900
                    "
                    onKeyDown={(event) => {
                        if (event.key === "ArrowLeft") {
                            event.preventDefault();
                            changeImage(-1);
                        }

                        if (event.key === "ArrowRight") {
                            event.preventDefault();
                            changeImage(1);
                        }
                    }}
                >
                    {current ? (
                        <>
                            <div
                                key={current.src}
                                className="pj-image absolute inset-0"
                            >
                                <ProjectScreenshot
                                    image={current}
                                    sizes="
                                        (max-width: 1023px) 90vw,
                                        50vw
                                    "
                                    className="object-contain"
                                />
                            </div>

                            {/* Ampliar imagen */}

                            <button
                                ref={expandRef}
                                type="button"
                                onClick={openGallery}
                                aria-label="Ampliar imagen"
                                className={`
                                    ${galleryButton}
                                    absolute right-3 top-3 z-20
                                `}
                            >
                                <Icon name="expand" className="h-4 w-4" />
                            </button>

                            {/* Navegación */}

                            {total > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            changeImage(-1)
                                        }
                                        aria-label="Imagen anterior"
                                        className={`
                                            ${galleryButton}
                                            absolute left-3 top-1/2 z-20
                                            -translate-y-1/2
                                        `}
                                    >
                                        <Icon name="left" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            changeImage(1)
                                        }
                                        aria-label="Imagen siguiente"
                                        className={`
                                            ${galleryButton}
                                            absolute right-3 top-1/2 z-20
                                            -translate-y-1/2
                                        `}
                                    >
                                        <Icon name="right" />
                                    </button>
                                </>
                            )}

                            <div
                                className="
                                    pointer-events-none absolute
                                    inset-x-0 bottom-0
                                    bg-gradient-to-t
                                    from-black/75 to-transparent
                                    px-4 pb-4 pt-10
                                "
                            >
                                <div
                                    className="
                                        flex items-center
                                        justify-between gap-3
                                    "
                                >
                                    <span className="text-xs font-medium">
                                        {current.label}
                                    </span>

                                    <span
                                        className="
                                            rounded-full bg-black/30
                                            px-3 py-1.5
                                            text-[10px] tabular-nums
                                            backdrop-blur-md
                                        "
                                    >
                                        {activeImage + 1} / {total}
                                    </span>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div
                            className="
                                flex h-full flex-col
                                items-center justify-center
                                gap-4 p-6 text-center
                            "
                        >
                            <Icon
                                name="image"
                                className="h-10 w-10 text-white/30"
                            />

                            <p className="text-sm text-white/60">
                                Próximamente, imágenes del proyecto.
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Miniaturas */}

            {total > 1 && (
                <div
                    role="group"
                    aria-label="Imágenes del proyecto"
                    className="
                        mt-3 flex gap-2
                        overflow-x-auto p-1
                    "
                >
                    {project.images.map((image, index) => {
                        const active = activeImage === index;

                        return (
                            <button
                                key={image.src}
                                type="button"
                                onClick={() => setActiveImage(index)}
                                aria-label={`Ver ${image.label}`}
                                aria-pressed={active}
                                className={`
                                    group relative aspect-[16/10]
                                    w-[calc((100%-1.5rem)/4)]
                                    min-w-[72px] max-w-[150px]
                                    shrink-0 cursor-pointer
                                    overflow-hidden rounded-xl
                                    border-2 bg-slate-900
                                    transition-all duration-300
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-2
                                    focus-visible:outline-white
                                    ${
                                    active
                                        ? "border-white opacity-100"
                                        : "border-white/10 opacity-55 hover:opacity-100"
                                }
                                `}
                            >
                                <ProjectScreenshot
                                    image={image}
                                    sizes="150px"
                                    className="
                                        object-cover
                                        transition-transform duration-300
                                        group-hover:scale-105
                                    "
                                />
                            </button>
                        );
                    })}
                </div>
            )}

            <p className="sr-only" aria-live="polite">
                {current
                    ? `${current.label}, imagen ${activeImage + 1} de ${total}`
                    : "No hay imágenes disponibles"}
            </p>

            {/* Galería ampliada */}

            <dialog
                ref={dialogRef}
                aria-label={`Galería de ${project.title}`}
                onClose={() => expandRef.current?.focus()}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        closeGallery();
                    }
                }}
                onKeyDown={(event) => {
                    if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        changeImage(-1);
                    }

                    if (event.key === "ArrowRight") {
                        event.preventDefault();
                        changeImage(1);
                    }
                }}
                className="
                    pj-dialog fixed inset-0 m-auto
                    max-h-[95dvh] w-[95vw]
                    max-w-[1400px]
                    overflow-auto rounded-[24px]
                    border border-white/15
                    bg-slate-950 p-0 text-white
                    shadow-2xl
                "
            >
                <div>
                    <div
                        className="
                            flex items-center
                            justify-between gap-4
                            px-4 py-3 sm:px-6
                        "
                    >
                        <div>
                            <p className="text-sm font-semibold">
                                {project.title}
                            </p>

                            <p className="mt-0.5 text-xs text-white/60">
                                {current?.label}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={closeGallery}
                            aria-label="Cerrar galería"
                            className={galleryButton}
                        >
                            <Icon name="close" />
                        </button>
                    </div>

                    {current && (
                        <div
                            className="
                                relative h-[55dvh]
                                w-full bg-black
                                sm:h-[70dvh]
                            "
                        >
                            <ProjectScreenshot
                                key={current.src}
                                image={current}
                                sizes="95vw"
                                className="object-contain"
                            />
                        </div>
                    )}

                    {total > 1 && (
                        <div
                            className="
                                flex items-center
                                justify-center gap-6 p-4
                            "
                        >
                            <button
                                type="button"
                                onClick={() => changeImage(-1)}
                                aria-label="Imagen anterior"
                                className={galleryButton}
                            >
                                <Icon name="left" />
                            </button>

                            <span className="text-sm tabular-nums text-white/70">
                                {activeImage + 1} / {total}
                            </span>

                            <button
                                type="button"
                                onClick={() => changeImage(1)}
                                aria-label="Imagen siguiente"
                                className={galleryButton}
                            >
                                <Icon name="right" />
                            </button>
                        </div>
                    )}
                </div>
            </dialog>
        </div>
    );
}

/* ──────────────────────────────────────
   TARJETA DE PROYECTO
────────────────────────────────────── */

function ProjectCard({
                         project,
                         index,
                     }: {
    project: Project;
    index: number;
}) {
    const status = STATUS[project.status];

    return (
        <article
            style={{
                "--project-color": project.color,
            } as CSSProperties}
            className="
                pj-enter relative isolate
                overflow-hidden rounded-[28px]
                border border-white/20
                bg-black/10
                shadow-[0_20px_70px_rgba(0,0,0,0.08)]
                sm:rounded-[36px]
            "
        >
            {/* Iluminación personalizada */}

            <div
                aria-hidden="true"
                className="
                    pointer-events-none absolute
                    -left-32 top-0 -z-10
                    h-80 w-80 rounded-full
                    bg-[var(--project-color)]
                    opacity-[0.12] blur-[110px]
                "
            />

            <div
                className="
                    grid items-center gap-7
                    p-4 sm:p-7
                    lg:grid-cols-[1.15fr_0.85fr]
                    lg:gap-10 lg:p-9
                    xl:gap-12 xl:p-12
                "
            >
                {/* Galería */}

                <ProjectGallery project={project} />

                {/* Información */}

                <div>
                    <div
                        className="
                            mb-5 flex flex-wrap
                            items-center gap-3
                        "
                    >
                        <span
                            className="
                                text-xs font-medium
                                tabular-nums text-white/50
                            "
                        >
                            {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="h-px w-5 bg-white/30" />

                        <span
                            className="
                                inline-flex items-center gap-2
                                rounded-full border border-white/10
                                bg-white/10 px-3 py-1.5
                                text-[10px] font-medium
                            "
                        >
                            <span
                                className={`
                                    h-1.5 w-1.5 rounded-full
                                    ${status.color}
                                `}
                            />

                            {status.label}
                        </span>
                    </div>

                    <h2
                        className="
                            text-[clamp(2.2rem,4vw,4rem)]
                            font-bold leading-none
                            tracking-[-0.045em]
                        "
                    >
                        {project.title}
                    </h2>

                    <p
                        className="
                            mt-3 text-sm font-medium
                            text-[#BAE6FD]
                        "
                    >
                        {CATEGORIES[project.category]}
                    </p>

                    <p
                        className="
                            mt-5 max-w-xl
                            text-sm leading-relaxed
                            text-white/85 sm:text-base
                        "
                    >
                        {project.description}
                    </p>

                    {/* Funcionalidades */}

                    <div className="mt-7">
                        <h3
                            className="
                                mb-3 text-[10px]
                                font-semibold uppercase
                                tracking-[0.18em]
                                text-white/60
                            "
                        >
                            Qué desarrollamos
                        </h3>

                        <div className="grid gap-2 sm:grid-cols-2">
                            {project.features.map((feature) => (
                                <div
                                    key={feature}
                                    className="
                                        flex items-center gap-2.5
                                        rounded-xl
                                        border border-white/10
                                        bg-white/[0.06]
                                        p-3
                                    "
                                >
                                    <span
                                        className="
                                            flex h-6 w-6 shrink-0
                                            items-center justify-center
                                            rounded-full bg-white/10
                                            text-[#BAE6FD]
                                        "
                                    >
                                        <Icon
                                            name="check"
                                            className="h-3.5 w-3.5"
                                        />
                                    </span>

                                    <span className="text-xs font-medium leading-snug">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Acciones */}

                    <div
                        className="
                            mt-7 flex flex-wrap
                            items-center gap-3
                        "
                    >
                        {project.url && (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    group inline-flex
                                    items-center justify-center
                                    gap-3 rounded-full bg-white
                                    py-3 pl-5 pr-3
                                    text-sm font-bold text-sky-800
                                    transition-all duration-300
                                    hover:-translate-y-0.5
                                    hover:shadow-lg
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-white
                                    motion-reduce:transform-none
                                "
                            >
                                Visitar proyecto

                                <span
                                    className="
                                        flex h-8 w-8
                                        items-center justify-center
                                        rounded-full bg-sky-800
                                        text-white
                                    "
                                >
                                    <Icon
                                        name="arrow"
                                        className="
                                            h-4 w-4
                                            transition-transform
                                            group-hover:rotate-12
                                        "
                                    />
                                </span>
                            </a>
                        )}

                        <Link
                            href={`/contacto?proyecto=${encodeURIComponent(project.category)}`}
                            className="
                                inline-flex items-center
                                justify-center gap-2
                                rounded-full
                                border border-white/30
                                px-5 py-3.5
                                text-sm font-semibold
                                transition-colors
                                hover:bg-white/10
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-white
                            "
                        >
                            Quiero algo similar
                            <Icon name="arrow" className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}

/* ──────────────────────────────────────
   COMPONENTE PRINCIPAL
────────────────────────────────────── */

export function ProjectsShowcase() {
    const [filter, setFilter] =
        useState<Category | "all">("all");

    const availableCategories = Array.from(
        new Set(PROJECTS.map((project) => project.category))
    );

    const filteredProjects = PROJECTS.filter(
        (project) =>
            filter === "all" ||
            project.category === filter
    );

    return (
        <section
            className="
                relative isolate min-h-dvh
                w-full overflow-hidden
                bg-[#0369A1] text-white
            "
        >
            <style>{CSS}</style>

            <ProjectsBackground />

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
                {/* ─────────────────────
                    ENCABEZADO
                ───────────────────── */}

                <header
                    className="
                        pj-enter mb-8
                        flex flex-col gap-5
                        lg:mb-10 lg:flex-row
                        lg:items-end lg:justify-between
                    "
                >
                    <div>
                        <div
                            className="
                                mb-4 inline-flex items-center
                                gap-2 rounded-full
                                border border-white/20
                                bg-white/10 px-4 py-2
                                backdrop-blur-md
                            "
                        >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#BAE6FD]" />

                            <span
                                className="
                                    text-[10px] font-semibold
                                    uppercase tracking-[0.2em]
                                "
                            >
                                Nuestro portafolio
                            </span>
                        </div>

                        <h1
                            className="
                                text-[clamp(2.5rem,5vw,5rem)]
                                font-bold leading-[1.04]
                                tracking-[-0.045em]
                            "
                        >
                            Ideas que se convierten

                            <span className="block text-[#BAE6FD]">
                                en realidad.
                            </span>
                        </h1>
                    </div>

                    <p
                        className="
                            max-w-sm text-sm
                            leading-relaxed text-white/85
                            sm:text-base lg:pb-2
                        "
                    >
                        Conoce las soluciones que hemos
                        construido y cómo transformamos
                        las ideas de nuestros clientes
                        en experiencias digitales.
                    </p>
                </header>

                {/* ─────────────────────
                    FILTROS
                ───────────────────── */}

                {availableCategories.length > 1 && (
                    <div
                        role="group"
                        aria-label="Filtrar proyectos"
                        className="
                            mb-6 flex flex-wrap
                            items-center gap-2
                        "
                    >
                        {(
                            ["all", ...availableCategories] as const
                        ).map((category) => {
                            const active = filter === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setFilter(category)}
                                    className={`
                                        cursor-pointer rounded-full
                                        border px-5 py-2.5
                                        text-xs font-semibold
                                        transition-all duration-300
                                        focus-visible:outline-2
                                        focus-visible:outline-offset-4
                                        focus-visible:outline-white
                                        ${
                                        active
                                            ? "border-white bg-white text-sky-800"
                                            : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                                    }
                                    `}
                                >
                                    {category === "all"
                                        ? "Todos"
                                        : CATEGORIES[category]}
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* ─────────────────────
                    PROYECTOS
                ───────────────────── */}

                <div className="mb-3 flex items-center justify-between gap-4">
                    <span
                        className="
                            text-xs font-medium
                            text-white/65
                        "
                        aria-live="polite"
                    >
                        {filteredProjects.length === 1
                            ? "1 proyecto"
                            : `${filteredProjects.length} proyectos`}
                    </span>

                    <span
                        className="
                            hidden text-[10px]
                            uppercase tracking-[0.15em]
                            text-white/50 sm:block
                        "
                    >
                        Soluciones reales · Ideas reales
                    </span>
                </div>

                <div className="space-y-6 lg:space-y-8">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={PROJECTS.indexOf(project)}
                        />
                    ))}

                    {filteredProjects.length === 0 && (
                        <div
                            className="
                                rounded-[28px]
                                border border-white/15
                                bg-white/10
                                p-12 text-center
                            "
                        >
                            <p className="text-sm text-white/80">
                                Próximamente, nuevos proyectos.
                            </p>
                        </div>
                    )}
                </div>

                {/* ─────────────────────
                    LLAMADA A LA ACCIÓN
                ───────────────────── */}

                <div
                    className="
                        relative mt-8 overflow-hidden
                        rounded-[28px]
                        border border-white/20
                        bg-white/[0.08]
                        p-6 sm:p-8
                        lg:mt-10 lg:p-10
                    "
                >
                    <div
                        aria-hidden="true"
                        className="
                            pointer-events-none absolute
                            -right-20 -top-28
                            h-64 w-64 rotate-12
                            rounded-[38%] bg-white/[0.06]
                        "
                    />

                    <div
                        className="
                            relative flex flex-col
                            items-start justify-between gap-6
                            sm:flex-row sm:items-center
                        "
                    >
                        <div>
                            <p
                                className="
                                    mb-2 text-[10px]
                                    font-semibold uppercase
                                    tracking-[0.2em]
                                    text-[#BAE6FD]
                                "
                            >
                                El próximo puede ser el tuyo
                            </p>

                            <h2
                                className="
                                    text-2xl font-bold
                                    leading-tight tracking-tight
                                    sm:text-3xl
                                "
                            >
                                ¿Construimos algo juntos?
                            </h2>

                            <p
                                className="
                                    mt-2 max-w-xl
                                    text-sm leading-relaxed
                                    text-white/75
                                "
                            >
                                Cada negocio tiene una historia
                                diferente. Hagamos que la tuya
                                también tenga presencia digital.
                            </p>
                        </div>

                        <Link
                            href="/contacto"
                            className="
                                group inline-flex shrink-0
                                items-center justify-center
                                gap-3 rounded-full bg-white
                                py-3 pl-6 pr-3
                                text-sm font-bold text-sky-800
                                transition-all duration-300
                                hover:-translate-y-0.5
                                hover:shadow-lg
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-white
                                motion-reduce:transform-none
                            "
                        >
                            Iniciar mi proyecto

                            <span
                                className="
                                    flex h-9 w-9
                                    items-center justify-center
                                    rounded-full bg-sky-800
                                    text-white
                                "
                            >
                                <Icon
                                    name="arrow"
                                    className="
                                        h-4 w-4
                                        transition-transform
                                        group-hover:rotate-12
                                    "
                                />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
