export type Cta = { text: string; href: string };

export type SlideMeta = {
    id: "hero" | "sistemas" | "stack" | "cta";
    number: string;
    shortTitle: string;
    tag: string;
    title: string;
    subtitle: string;
    description: string;
    bgClass: string;
    badgeText: string;
    ctaPrimary: Cta;
    ctaSecondary: Cta;
};

export const SLIDES: readonly SlideMeta[] = [
    {
        id: "hero",
        number: "01",
        shortTitle: "ARQUITECTURA",
        tag: "INGENIERÍA DE SOFTWARE & SISTEMAS",
        title: "ARQUITECTURA DIGITAL PARA ESCALAR",
        subtitle: "KILLA DIGITAL // LIMA, PERÚ",
        description:
            "Desarrollamos aplicaciones web, sistemas a medida y plataformas transaccionales. Código limpio, estructura sólida y diseño enfocado en resultados.",
        bgClass: "bg-[#5B21B6]",
        badgeText: "text-[#5B21B6]",
        ctaPrimary: { text: "Cotizar sistema →", href: "/contacto" },
        ctaSecondary: { text: "Explorar servicios", href: "/servicios" },
    },
    {
        id: "sistemas",
        number: "02",
        shortTitle: "SISTEMAS & GESTIÓN",
        tag: "AUTOMATIZACIÓN & CONTROL",
        title: "SISTEMAS QUE ORDENAN TU OPERACIÓN",
        subtitle: "INTRANETS // PANELES // FLUJOS",
        description:
            "Deja atrás las hojas de cálculo desconectadas. Construimos paneles administrativos, control de inventarios, gestión de pedidos e integraciones por API.",
        bgClass: "bg-[#0369A1]",
        badgeText: "text-[#0369A1]",
        ctaPrimary: { text: "Ver soluciones →", href: "/servicios" },
        ctaSecondary: { text: "Casos de éxito", href: "/proyectos" },
    },
    {
        id: "stack",
        number: "03",
        shortTitle: "STACK TECNOLÓGICO",
        tag: "INFRAESTRUCTURA MODERNA",
        title: "VELOCIDAD, SEGURIDAD Y ESCALA REAL",
        subtitle: "NEXT.JS // SUPABASE // TYPESCRIPT",
        description:
            "Desplegamos con el ecosistema tecnológico de las startups globales. Interfaces reactivas al milisegundo y bases de datos relacionales con seguridad a nivel de fila.",
        bgClass: "bg-[#BE123C]",
        badgeText: "text-[#BE123C]",
        ctaPrimary: { text: "Ver proyectos →", href: "/proyectos" },
        ctaSecondary: { text: "Solicitar diagnóstico", href: "/contacto" },
    },
    {
        id: "cta",
        number: "04",
        shortTitle: "PRODUCCIÓN",
        tag: "INICIEMOS EL DESPLIEGUE",
        title: "LLEVA TU IDEA A PRODUCCIÓN HOY",
        subtitle: "PROPUESTA TÉCNICA EN < 24H",
        description:
            "Cuéntanos qué proceso quieres digitalizar o qué plataforma deseas lanzar. Diseñamos una hoja de ruta clara y a la medida de tu negocio.",
        bgClass: "bg-[#047857]",
        badgeText: "text-[#047857]",
        ctaPrimary: { text: "Iniciar proyecto ahora →", href: "/contacto" },
        ctaSecondary: { text: "Catálogo de servicios", href: "/servicios" },
    },
] as const;

export const SLIDE_IDS = SLIDES.map((s) => s.id);


export const HERO_CONTENT = {
    valueTitle: "Ingeniería Full-Stack sin plantillas genéricas",
    valueText:
        "Separamos la vista comercial de tus clientes y construimos paneles privados para que controles pedidos, usuarios y métricas.",
    stats: [
        { label: "ARQUITECTURA", value: "FULL-STACK", note: "Web, Móvil & API" },
        { label: "DESARROLLO", value: "100% MEDIDA", note: "Escalabilidad real" },
    ],
} as const;

export const SYSTEM_MODULES = [
    {
        title: "Paneles & CRM",
        text: "Administración centralizada de clientes, recepción de pedidos y seguimiento en tiempo real.",
    },
    {
        title: "Control de Roles",
        text: "Permisos seguros en base de datos para administradores, operadores y clientes finales.",
    },
] as const;

export const STACK_LAYERS = [
    { layer: "01 / FRONTEND", tech: "Next.js 16 & React", spec: "SSR / App Router" },
    { layer: "02 / ESTILOS", tech: "Tailwind CSS v4", spec: "UI Lineal de Alto Impacto" },
    { layer: "03 / BACKEND & DB", tech: "Supabase & PostgreSQL", spec: "Seguridad RLS / Tiempo Real" },
    { layer: "04 / LENGUAJE", tech: "TypeScript Estricto", spec: "Código Sólido & Escalable" },
] as const;

export const LAUNCH_PHASES = [
    {
        title: "Alcance & Arquitectura",
        text: "Definimos los módulos, roles de usuario y estructura de datos de tu sistema.",
    },
    {
        title: "Desarrollo & Sprints",
        text: "Construcción ágil con avances funcionales que puedes probar en tiempo real.",
    },
    {
        title: "Despliegue a Producción",
        text: "Puesta en marcha en servidores globales, configuración de dominio y entrega.",
    },
] as const;