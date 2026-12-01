export type Cta = {
    text: string;
    href: string;
};

export type SlideId =
    | "hero"
    | "web"
    | "sistemas"
    | "ecommerce"
    | "biometricos"
    | "cta";

export type Shape = {
    x: string;
    y: string;
    scale: number;
    rotate: number;
    radius: string;
    color: string;
};

export type VisualAsset = {
    src: string;
    alt: string;
    width: number;
    height: number;
    className: string;
    animation?: "float" | "float-slow" | "pulse" | "none";
    delay?: number;
};

export type SlideMeta = {
    id: SlideId;
    shortTitle: string;
    tag: string;
    title: string;
    accent: string;
    text: string;

    chips?: readonly string[];

    bgClass: string;
    inkClass: string;
    accentClass: string;

    shapes: readonly [Shape, Shape];
    visuals: readonly VisualAsset[];

    ctaPrimary: Cta;
};

const BLOB_A = "63% 37% 54% 46% / 55% 48% 52% 45%";
const BLOB_B = "30% 70% 70% 30% / 30% 30% 70% 70%";
const BLOB_C = "40% 60% 30% 70% / 60% 30% 70% 40%";

export const SLIDES: readonly SlideMeta[] = [

    /* ─────────────────────────────────────────
       01. INICIO
    ───────────────────────────────────────── */

    {
        id: "hero",
        shortTitle: "Inicio",
        tag: "Estudio digital · Lima, Perú",

        title: "Tu negocio.",
        accent: "Sin límites digitales.",

        text: "Diseño y tecnología a tu medida.",

        bgClass: "bg-[#5B21B6]",
        inkClass: "text-[#5B21B6]",
        accentClass: "text-[#FDE68A]",

        shapes: [
            {
                x: "55vw",
                y: "8vh",
                scale: 1.15,
                rotate: 0,
                radius: "50%",
                color: "rgba(167,139,250,.38)",
            },
            {
                x: "-14vw",
                y: "65vh",
                scale: 0.7,
                rotate: 25,
                radius: BLOB_B,
                color: "rgba(255,255,255,.07)",
            },
        ],

        visuals: [
            {
                src: "/showcase/hero/laptop.webp",
                alt: "Plataforma digital desarrollada a medida",
                width: 1100,
                height: 850,
                className: "left-[0%] top-[8%] w-[94%] z-10",
                animation: "float-slow",
            },
            {
                src: "/showcase/hero/mobile.webp",
                alt: "Aplicación web responsive",
                width: 450,
                height: 800,
                className: "right-0 bottom-[0%] w-[32%] z-20",
                animation: "float",
                delay: -2,
            },
            {
                src: "/showcase/hero/card.webp",
                alt: "",
                width: 500,
                height: 350,
                className: "left-0 bottom-[8%] w-[38%] z-30",
                animation: "float",
                delay: -4,
            },
        ],

        ctaPrimary: {
            text: "Cotizar mi proyecto",
            href: "/contacto",
        },

    },

    /* ─────────────────────────────────────────
       02. DESARROLLO WEB
    ───────────────────────────────────────── */

    {
        id: "web",
        shortTitle: "Desarrollo web",
        tag: "Diseño y desarrollo web",

        title: "Haz que te",
        accent: "encuentren.",

        text: "Webs que representan tu marca.",

        bgClass: "bg-[#4338CA]",
        inkClass: "text-[#4338CA]",
        accentClass: "text-[#C7D2FE]",

        shapes: [
            {
                x: "52vw",
                y: "14vh",
                scale: 1.15,
                rotate: -15,
                radius: "28%",
                color: "rgba(129,140,248,.40)",
            },
            {
                x: "-10vw",
                y: "-15vh",
                scale: 0.65,
                rotate: 35,
                radius: BLOB_A,
                color: "rgba(255,255,255,.08)",
            },
        ],

        visuals: [
            {
                src: "/showcase/web/browser.webp",
                alt: "Diseño de página web corporativa",
                width: 1100,
                height: 850,
                className: "left-0 top-[5%] w-[96%] z-10",
                animation: "float-slow",
            },
            {
                src: "/showcase/web/responsive.webp",
                alt: "Adaptación del diseño a dispositivos móviles",
                width: 450,
                height: 800,
                className: "right-0 bottom-0 w-[34%] z-20",
                animation: "float",
                delay: -3,
            },
        ],

        ctaPrimary: {
            text: "Quiero mi web",
            href: "/contacto",
        },

    },

    /* ─────────────────────────────────────────
       03. SISTEMAS WEB
    ───────────────────────────────────────── */

    {
        id: "sistemas",
        shortTitle: "Sistemas web",
        tag: "Software a medida",

        title: "Menos tareas.",
        accent: "Más control.",

        text: "Todo tu negocio, en un solo lugar.",

        bgClass: "bg-[#0369A1]",
        inkClass: "text-[#0369A1]",
        accentClass: "text-[#BAE6FD]",

        shapes: [
            {
                x: "49vw",
                y: "20vh",
                scale: 1.2,
                rotate: 35,
                radius: BLOB_A,
                color: "rgba(56,189,248,.36)",
            },
            {
                x: "-8vw",
                y: "70vh",
                scale: 0.8,
                rotate: -10,
                radius: "50%",
                color: "rgba(255,255,255,.08)",
            },
        ],

        visuals: [
            {
                src: "/showcase/sistemas/dashboard.webp",
                alt: "Sistema de gestión empresarial",
                width: 1100,
                height: 850,
                className: "left-0 top-[8%] w-full z-10",
                animation: "float-slow",
            },
            {
                src: "/showcase/sistemas/analytics.webp",
                alt: "",
                width: 500,
                height: 350,
                className: "right-0 top-0 w-[38%] z-20",
                animation: "float",
                delay: -2,
            },
            {
                src: "/showcase/sistemas/inventory.webp",
                alt: "",
                width: 500,
                height: 350,
                className: "left-0 bottom-[3%] w-[40%] z-30",
                animation: "float",
                delay: -4,
            },
        ],

        ctaPrimary: {
            text: "Digitalizar mi negocio",
            href: "/contacto",
        },

    },

    /* ─────────────────────────────────────────
       04. E-COMMERCE
    ───────────────────────────────────────── */

    {
        id: "ecommerce",
        shortTitle: "E-commerce",
        tag: "Comercio electrónico",

        title: "Tu tienda.",
        accent: "Siempre abierta.",

        text: "Vende online, sin complicaciones.",

        chips: ["Catálogo", "Pagos online", "Pedidos"],

        bgClass: "bg-[#C2410C]",
        inkClass: "text-[#C2410C]",
        accentClass: "text-[#FFEDD5]",

        shapes: [
            {
                x: "54vw",
                y: "10vh",
                scale: 1.1,
                rotate: 45,
                radius: "32%",
                color: "rgba(251,146,60,.42)",
            },
            {
                x: "-12vw",
                y: "60vh",
                scale: 0.75,
                rotate: -25,
                radius: BLOB_C,
                color: "rgba(255,255,255,.09)",
            },
        ],

        visuals: [
            {
                src: "/showcase/ecommerce/store.webp",
                alt: "Tienda virtual y experiencia de compra",
                width: 950,
                height: 1000,
                className: "left-[5%] top-[0%] w-[82%] z-10",
                animation: "float-slow",
            },
            {
                src: "/showcase/ecommerce/products.webp",
                alt: "",
                width: 500,
                height: 400,
                className: "right-0 top-[10%] w-[40%] z-20",
                animation: "float",
                delay: -2,
            },
            {
                src: "/showcase/ecommerce/shopping-bag.webp",
                alt: "",
                width: 400,
                height: 450,
                className: "left-0 bottom-0 w-[35%] z-30",
                animation: "float",
                delay: -4,
            },
        ],

        ctaPrimary: {
            text: "Crear mi tienda",
            href: "/contacto",
        },

    },

    /* ─────────────────────────────────────────
       05. CONTROL BIOMÉTRICO
    ───────────────────────────────────────── */

    {
        id: "biometricos",
        shortTitle: "Biométricos",
        tag: "Control de asistencia inteligente",

        title: "Un toque.",
        accent: "Todo registrado.",

        text: "Control de asistencia inteligente.",

        bgClass: "bg-[#0F766E]",
        inkClass: "text-[#0F766E]",
        accentClass: "text-[#CCFBF1]",

        shapes: [
            {
                x: "52vw",
                y: "15vh",
                scale: 1.2,
                rotate: -20,
                radius: BLOB_C,
                color: "rgba(45,212,191,.35)",
            },
            {
                x: "-7vw",
                y: "-12vh",
                scale: 0.8,
                rotate: 30,
                radius: "35%",
                color: "rgba(255,255,255,.08)",
            },
        ],

        visuals: [
            {
                src: "/showcase/biometricos/device.webp",
                alt: "Dispositivo biométrico de control de asistencia",
                width: 800,
                height: 1000,
                className: "left-[20%] top-0 w-[62%] z-20",
                animation: "float-slow",
            },
            {
                src: "/showcase/biometricos/attendance.webp",
                alt: "Panel de registros de asistencia",
                width: 800,
                height: 600,
                className: "left-0 bottom-[5%] w-[75%] z-10",
                animation: "float",
                delay: -3,
            },
            {
                src: "/showcase/biometricos/facial.webp",
                alt: "",
                width: 400,
                height: 400,
                className: "right-0 top-[10%] w-[30%] z-30",
                animation: "pulse",
            },
        ],

        ctaPrimary: {
            text: "Conocer la solución",
            href: "/contacto",
        },

    },
    /* ─────────────────────────────────────────
       06. CONTACTO
    ───────────────────────────────────────── */

    {
        id: "cta",
        shortTitle: "Hablemos",
        tag: "Construyamos algo increíble",

        title: "¿Qué tienes",
        accent: "en mente?",

        text: "Hagámoslo realidad.",

        bgClass: "bg-[#047857]",
        inkClass: "text-[#047857]",
        accentClass: "text-[#D9F99D]",

        shapes: [
            {
                x: "52vw",
                y: "5vh",
                scale: 1.25,
                rotate: -20,
                radius: BLOB_C,
                color: "rgba(52,211,153,.35)",
            },
            {
                x: "-10vw",
                y: "65vh",
                scale: 0.7,
                rotate: 10,
                radius: "50%",
                color: "rgba(255,255,255,.10)",
            },
        ],

        visuals: [],

        ctaPrimary: {
            text: "Hablemos de tu proyecto",
            href: "/contacto",
        },

    },
] as const;

export const SLIDE_IDS = SLIDES.map((slide) => slide.id);

export const SERVICES = [
    { id: "web", label: "Una web", detail: "Presencia digital" },
    { id: "sistemas", label: "Un sistema", detail: "Automatiza procesos" },
    { id: "ecommerce", label: "Una tienda", detail: "Vende online" },
    { id: "biometricos", label: "Control de asistencia", detail: "Gestiona horarios" },
] as const;

export const SYSTEM_FEATURES = [
        { title: "Inventario", text: "Consulta tus productos y existencias." },
        { title: "Pedidos", text: "Organiza las operaciones de tu negocio." },
        { title: "Reportes", text: "Consulta información para tomar decisiones." },
]

