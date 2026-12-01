"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

import {
    SLIDES,
    SLIDE_IDS,
    SERVICES,
    SYSTEM_FEATURES,
    type Shape,
    type SlideMeta,
    type VisualAsset,
} from "@/app/components/public/slides/Slides.data";

import {useSlideNavigation} from "@/app/components/public/slides/useSlideNavigation";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const CSS = `
    @keyframes k-float {
        0%, 100% {
            transform: translate3d(0, 0, 0) rotate(-2deg);
        }

        50% {
            transform: translate3d(0, -16px, 0) rotate(2deg);
        }
    }

    @keyframes k-float-slow {
        0%, 100% {
            transform: translate3d(0, 0, 0);
        }

        50% {
            transform: translate3d(0, -22px, 0);
        }
    }

    @keyframes k-pulse {
        0%, 100% {
            transform: scale(1);
            opacity: .85;
        }

        50% {
            transform: scale(1.06);
            opacity: 1;
        }
    }

    @keyframes k-orbit {
        from {
            transform: rotate(0deg);
        }

        to {
            transform: rotate(360deg);
        }
    }

    .k-item {
        opacity: 0;
        transform: translate3d(0, 28px, 0);

        transition:
            opacity .55s ease,
            transform .85s ${EASE};
    }

    [data-active="true"] .k-item {
        opacity: 1;
        transform: translate3d(0, 0, 0);
        transition-delay: calc(.18s + var(--i, 0) * .09s);
    }

    .k-visual {
        opacity: 0;
        transform: translate3d(45px, 20px, 0) scale(.92);

        transition:
            opacity .7s ease,
            transform 1s ${EASE};
    }

    [data-active="true"] .k-visual {
        opacity: 1;
        transform: translate3d(0, 0, 0) scale(1);
        transition-delay: .25s;
    }

    .k-morph {
        transition:
            transform 1.2s ${EASE},
            border-radius 1.2s ${EASE},
            background-color .9s ease;
    }

    .k-noise {
        background-image: radial-gradient(
            rgba(255, 255, 255, .18) .6px,
            transparent .6px
        );

        background-size: 5px 5px;
        opacity: .12;
    }

    .k-scroll {
        scrollbar-width: none;
        -ms-overflow-style: none;
    }

    .k-scroll::-webkit-scrollbar {
        display: none;
    }

    @media (max-width: 1023px) {
        /* Lock only the document hosting the showcase. */
        html:has(.k-showcase), body:has(.k-showcase) {
            overflow: hidden;
            overscroll-behavior: none;
        }

        .k-showcase {
            position: fixed;
            inset: 0;
            height: 100dvh;
            overflow: hidden;
            overscroll-behavior: none;
        }

        .k-track {
            position: absolute;
            top: 88px;
            bottom: calc(108px + env(safe-area-inset-bottom, 0px));
            height: auto;
            will-change: auto;
            transition-duration: 360ms;
        }

        .k-scroll {
            min-height: 0;
            overscroll-behavior: contain;
            touch-action: pan-y pinch-zoom;
            padding-top: 8px;
            padding-bottom: 16px;
        }

        .k-morph {
            opacity: .65;
            transition: none;
        }

        .k-fx { animation: none !important; }
        .k-ambient-heavy { display: none; }
        .k-tile { backdrop-filter: none; -webkit-backdrop-filter: none; }
        .k-asset { filter: none; }

        .k-item, .k-visual {
            transform: none;
            transition: opacity .2s ease;
        }
        [data-active="true"] .k-item,
        [data-active="true"] .k-visual {
            transform: none;
            transition-delay: 0s;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .k-fx {
            animation: none !important;
        }

        .k-item,
        .k-visual,
        .k-track,
        .k-morph {
            transition: none !important;
        }
    }
    
    @keyframes k-swipe-hint {
        0%, 100% {
            transform: translateX(0);
        }
    
        25% {
            transform: translateX(-4px);
        }
    
        75% {
            transform: translateX(4px);
        }
    }
    
    .k-swipe-hint {
        animation: k-swipe-hint 1.5s ease-in-out 3;
    }
    
    @media (prefers-reduced-motion: reduce) {
        .k-swipe-hint {
            animation: none;
        }
    }
`;

const stag = (index: number) =>
    ({
        "--i": index,
    }) as CSSProperties;

const ANIMATIONS: Record<
    NonNullable<VisualAsset["animation"]>,
    CSSProperties
> = {
    float: {
        animationName: "k-float",
        animationDuration: "6s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",
    },

    "float-slow": {
        animationName: "k-float-slow",
        animationDuration: "9s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",
    },

    pulse: {
        animationName: "k-pulse",
        animationDuration: "4s",
        animationTimingFunction: "ease-in-out",
        animationIterationCount: "infinite",
    },

    none: {
        animationName: "none",
    },
};

function Morph({
                   shapes,
               }: {
    shapes: readonly Shape[];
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
            {shapes.map((shape, index) => (
                <div
                    key={index}
                    className="
                        k-morph
                        absolute left-0 top-0
                        h-[26rem] w-[26rem]
                        lg:h-[36rem] lg:w-[36rem]
                        2xl:h-[44rem] 2xl:w-[44rem]
                    "
                    style={{
                        transform: `
                            translate3d(
                                ${shape.x},
                                ${shape.y},
                                0
                            )
                            rotate(${shape.rotate}deg)
                            scale(${shape.scale})
                        `,
                        borderRadius: shape.radius,
                        backgroundColor: shape.color,
                        transitionDelay: `${index * 90}ms`,
                    }}
                />
            ))}
        </div>
    );
}

function AmbientDetails() {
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
                    k-ambient-heavy absolute -right-[10%] -top-[30%]
                    h-[650px] w-[650px]
                    rounded-full bg-white/[0.07]
                    blur-[120px]
                "
            />

            <div
                className="
                    k-ambient-heavy absolute -bottom-[40%] -left-[10%]
                    h-[650px] w-[650px]
                    rounded-full bg-black/15
                    blur-[130px]
                "
            />

            <div className="k-ambient-heavy k-noise absolute inset-0"/>
            <div
                className="
                    k-ambient-heavy absolute right-0 top-0
                    h-full w-[55%]
                    opacity-[0.045]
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
                    maskImage: `
                        linear-gradient(
                            to right,
                            transparent,
                            black
                        )
                    `,
                }}
            />
            <div
                className="
                    absolute -right-28 -top-28
                    hidden h-96 w-96
                    rounded-full border border-white/10
                    lg:block
                "
            />

            <div
                className="absolute -right-40 -top-40 hidden h-[480px] w-[480px] rounded-full border border-white/[0.07] lg:block"
            />
        </div>
    );
}

// Tailwind widths in Slides.data are percentages of the artwork container.
function getAssetSizes(asset: VisualAsset, compact: boolean) {
    const match = asset.className.match(/(?:^|\s)w-\[(\d+(?:\.\d+)?)%\]/);
    const fraction = match ? Number(match[1]) / 100 : 1;
    const mobileMax = compact ? 250 : 390;
    const mobileVw = compact ? 75 : 90;
    return `(max-width: 640px) min(${Math.ceil(mobileVw * fraction)}vw, ${Math.ceil(mobileMax * fraction)}px), (max-width: 1023px) ${Math.ceil(mobileMax * fraction)}px, (max-width: 1535px) 45vw, 680px`;
}

function SlideVisual({
                         slide,
                         active,
                         shouldLoad,
                         compact = false,
                     }: {
    slide: SlideMeta;
    active: boolean;
    shouldLoad: boolean;
    compact?: boolean;
}) {
    return (
        <div
            className={`k-visual relative isolate mx-auto aspect-square w-full ${compact ? "max-w-[250px] lg:max-w-[340px]" : "max-w-[390px] lg:max-w-[min(520px,52dvh)] 2xl:max-w-[min(620px,56dvh)]"}`}
        >
            <div
                aria-hidden="true"
                className="
                    k-ambient-heavy absolute inset-[15%]
                    rounded-full bg-white/10
                    blur-[65px]
                "
            />
            <div
                aria-hidden="true"
                className="
                    k-fx
                    absolute inset-[3%]
                    rounded-full
                    border border-dashed border-white/20
                "
                style={{
                    animation: active
                        ? "k-orbit 90s linear infinite"
                        : "none",
                }}
            >
                <span
                    className="
                        absolute left-1/2 -top-1
                        h-2 w-2 rounded-full
                        bg-white/70
                    "
                />

                <span
                    className="
                        absolute -bottom-1 left-1/2
                        h-2 w-2 rounded-full
                        bg-white/40
                    "
                />
            </div>
            <div
                aria-hidden="true"
                className="
                    absolute inset-[12%]
                    rounded-full
                    border border-white/10
                "
            />
            {shouldLoad &&
                slide.visuals.map((asset, index) => (
                    <div
                        key={asset.src}
                        className={`
                            absolute
                            ${asset.className}
                        `}
                    >
                        <div
                            className="k-fx"
                            style={{
                                ...ANIMATIONS[
                                    active ? (asset.animation ?? "none") : "none"
                                    ],
                                animationDelay: `${asset.delay ?? 0}s`,
                            }}
                        >
                            <Image
                                src={asset.src}
                                alt={asset.alt}
                                width={asset.width}
                                height={asset.height}
                                sizes={getAssetSizes(asset, compact)}
                                unoptimized={process.env.NODE_ENV === "development"}
                                priority={
                                    slide.id === "hero" &&
                                    index === 0
                                }
                                loading={
                                    slide.id === "hero" &&
                                    index === 0
                                        ? undefined
                                        : "lazy"
                                }
                                draggable={false}
                                className="
                                    k-asset pointer-events-none
                                    h-auto w-full select-none
                                    object-contain
                                    drop-shadow-[0_25px_35px_rgba(0,0,0,0.18)]
                                "
                            />
                        </div>
                    </div>
                ))}
            <div
                aria-hidden="true"
                className="
                    k-fx
                    absolute left-[7%] top-[12%]
                    h-3 w-3 rotate-45
                    rounded-[2px] bg-white/80
                "
                style={{
                    animation: active
                        ? "k-pulse 4s ease-in-out infinite"
                        : "none",
                }}
            />

            <div
                aria-hidden="true"
                className="
                    absolute bottom-[16%] right-[6%]
                    h-2 w-2 rounded-full bg-white/60
                "
            />

        </div>
    );
}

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


const primaryButton = "group inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

function Heading({ slide, className = "" }: { slide: SlideMeta; className?: string }) {
    const Title = slide.id === "hero" ? "h1" : "h2";
    return (
        <header className={`k-item ${className}`} style={stag(0)}>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.22em] text-white/85">{slide.tag}</p>
            <Title className="text-[clamp(2.3rem,4.5vw,4.8rem)] font-bold leading-[1.02] tracking-[-.045em]">
                {slide.title}{" "}<span className={slide.accentClass}>{slide.accent}</span>
            </Title>
            <p className="mt-3 text-base text-white/90 md:text-lg">{slide.text}</p>
        </header>
    );
}

function Action({ slide, text, href }: { slide: SlideMeta; text?: string; href?: string }) {
    return <Link href={href ?? slide.ctaPrimary.href} className={`${primaryButton} ${slide.inkClass}`}>
        {text ?? slide.ctaPrimary.text}
        <ArrowIcon
            className={`
                                        hidden h-4 w-4 shrink-0
                                        transition-transform duration-300
                                        group-hover:-translate-y-0.5
                                        group-hover:translate-x-0.5
                                        xl:block
                                    `}
        />
    </Link>;
}

const tile = "k-tile rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md";
const split = "grid items-center gap-6 lg:grid-cols-2 lg:gap-12";

type LayoutProps = { slide: SlideMeta; active: boolean; shouldLoad: boolean; goTo: (index: number) => void };

function SlideLayout({ slide, active, shouldLoad, goTo }: LayoutProps) {
    const [feature, setFeature] = useState(0);
    const [project, setProject] = useState<string>("");
    const visual = <SlideVisual slide={slide} active={active} shouldLoad={shouldLoad} />;
    switch (slide.id) {
        case "hero":
            return <div className="space-y-5">
                <div className={split}>
                    <div className="space-y-5"><Heading slide={slide}/><Action slide={slide}/></div>
                    {visual}
                </div>
                <nav aria-label="Explorar servicios" className="k-item grid grid-cols-2 gap-2 lg:grid-cols-4" style={stag(1)}>
                    {SERVICES.map(service => <button type="button" key={service.id} onClick={() => { const index = SLIDE_IDS.indexOf(service.id); if (index >= 0) goTo(index); }} className={`${tile} group text-left transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white`}>
                        <span className="flex items-center justify-between gap-2 font-semibold">{service.label}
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
                        /></span>
                        <span className="mt-1 block text-xs text-white/80">{service.detail}</span>
                    </button>)}
                </nav>
            </div>;
        case "web":
            return <div className="flex flex-col items-center gap-3 text-center">
                <Heading slide={slide} className="max-w-5xl"/>
                <div className="w-full max-w-3xl"><SlideVisual slide={slide} active={active} shouldLoad={shouldLoad} compact/></div>
                <div className="k-item" style={stag(1)}><Action slide={slide}/></div>
            </div>;
        case "sistemas":
            return <div className="space-y-5">
                <Heading slide={slide}/>
                <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
                    <div className={`${tile} relative flex min-h-[220px] items-center justify-center`}>
                        <SlideVisual slide={slide} active={active} shouldLoad={shouldLoad} compact/>
                    </div>
                    <div className="k-item grid gap-2" style={stag(1)}>
                        {SYSTEM_FEATURES.map((item, index) => <button key={item.title} type="button" aria-expanded={feature === index} onClick={() => setFeature(index)} className={`${tile} text-left transition focus-visible:outline-2 focus-visible:outline-white ${feature === index ? "bg-white/25" : "hover:bg-white/15"}`}>
                            <span className="flex justify-between gap-3 text-lg font-semibold">{item.title}<span aria-hidden="true">{feature === index ? "−" : "+"}</span></span>
                            {feature === index && <span className="mt-1 block text-sm text-white/90">{item.text}</span>}
                        </button>)}
                    </div>
                </div>
                <Action slide={slide}/>
            </div>;
        case "ecommerce":
            return <div className={split}>
                <div className="order-2 lg:order-1">{visual}</div>
                <div className="order-1 space-y-5 lg:order-2">
                    <Heading slide={slide}/>
                    <div className="k-item flex flex-wrap gap-2" style={stag(1)}>{(slide.chips ?? []).map((item, i) => <span key={item} className="rounded-full border border-white/25 px-3 py-2 text-xs">{String(i+1).padStart(2,"0")} · {item}</span>)}</div>
                    <Action slide={slide}/>
                </div>
            </div>;
        case "biometricos":
            return <div className="space-y-4 text-center">
                <Heading slide={slide}/>
                <div className="grid items-center gap-3 lg:grid-cols-[1fr_1.5fr_1fr]">
                    <div className={`${tile} k-item text-left`} style={stag(1)}><p className="text-xs text-white/85">01 · IDENTIFICA</p><p className="mt-2 text-xl font-semibold">Reconocimiento facial</p></div>
                    <SlideVisual slide={slide} active={active} shouldLoad={shouldLoad} compact/>
                    <div className={`${tile} k-item text-left`} style={stag(2)}><p className="text-xs text-white/85">02 · REGISTRA</p><p className="mt-2 text-xl font-semibold">Asistencia ✓</p></div>
                </div>
                <Action slide={slide}/>
            </div>;
        case "cta":
            return <div className="mx-auto max-w-3xl space-y-5 text-center">
                <Heading slide={slide}/>
                <fieldset className="k-item grid grid-cols-2 gap-3" style={stag(1)}>
                    <legend className="sr-only">Selecciona tu tipo de proyecto</legend>
                    {[...SERVICES.map(s => s.label), "Otra idea"].map(label => <label key={label} className={`${tile} flex cursor-pointer items-center gap-2 text-left text-sm font-semibold ${project === label ? "bg-white/25 ring-2 ring-white" : "hover:bg-white/20"}`}>
                        <input type="radio" name="killa-project" value={label} checked={project === label} onChange={() => setProject(label)} className="accent-white"/>{label}
                    </label>)}
                </fieldset>
                <Action slide={slide} href={project ? `/contacto?proyecto=${encodeURIComponent(project)}` : "/contacto"}/>
            </div>;
    }
}

function SideNavigation({
                            current,
                            goTo,
                        }: {
    current: number;
    goTo: (index: number) => void;
}) {
    return (
        <nav
            aria-label="Secciones de la presentación"
            className="
                absolute right-5 top-1/2 z-40
                hidden -translate-y-1/2
                flex-col items-center gap-4
                lg:flex xl:right-8
            "
        >
            {SLIDES.map((slide, index) => (
                <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Ir a ${slide.shortTitle}`}
                    aria-current={
                        current === index
                            ? "step"
                            : undefined
                    }
                    className="
                        group relative
                        flex h-5 w-5
                        cursor-pointer
                        items-center justify-center
                        focus-visible:outline-2
                        focus-visible:outline-white
                    "
                >
                    <span
                        className={`
                            w-1.5 rounded-full
                            transition-all duration-500
                            ${
                            current === index
                                ? "h-6 bg-white"
                                : "h-1.5 bg-white/35 group-hover:bg-white"
                        }
                        `}
                    />
                    <span
                        className="
                            pointer-events-none
                            absolute right-8
                            whitespace-nowrap
                            rounded-lg bg-black/25
                            px-3 py-1.5
                            text-xs font-medium
                            opacity-0 backdrop-blur-md
                            transition-opacity
                            group-hover:opacity-100
                            group-focus-visible:opacity-100
                        "
                    >
                        {slide.shortTitle}
                    </span>
                </button>
            ))}
        </nav>
    );
}

function SwipeHint() {
    return (
        <div
            className="
                pointer-events-none
                absolute inset-x-0 bottom-[76px] z-30
                flex items-center justify-center
                lg:hidden
            "
        >
            <div className="flex items-center gap-2 text-white/85">
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="k-swipe-hint h-5 w-5"
                >
                    <path d="M3 12h18" />
                    <path d="m7 8-4 4 4 4" />
                    <path d="m17 8 4 4-4 4" />
                </svg>

                <span className="text-xs font-medium">
                    Desliza para explorar
                </span>
            </div>
        </div>
    );
}
export function LandingShowcase() {
    const {
        current,
        goTo,
        total,
    } = useSlideNavigation(SLIDE_IDS);

    const active = SLIDES[current];

    return (
        <div
            className={`
                k-showcase relative isolate
                h-dvh w-full
                overflow-hidden
                text-white
                transition-colors duration-700
                ease-in-out
                motion-reduce:transition-none
                ${active.bgClass}
            `}
        >
            <style>{CSS}</style>
            <Morph shapes={active.shapes}/>
            <AmbientDetails/>
            <div
                className="
                    k-track relative z-10 flex h-full w-full
                    will-change-transform
                    transition-transform duration-700
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    motion-reduce:transition-none
                "
                style={{
                    transform: `
                        translate3d(
                            ${-current * 100}%,
                            0,
                            0
                        )
                    `,
                }}
            >
                {SLIDES.map((slide, index) => {
                    const isActive = index === current;
                    return (
                        <section
                            key={slide.id}
                            id={slide.id}
                            data-active={isActive}
                            inert={!isActive}
                            aria-label={slide.shortTitle}
                            className="
                                k-scroll
                                relative flex h-full
                                min-h-0 w-full shrink-0
                                overflow-x-hidden
                                overflow-y-auto
                                px-6 pb-28 pt-24
                                sm:px-10
                                lg:px-14 lg:pb-24 lg:pt-24
                                xl:px-20
                                2xl:px-24
                            "
                        >
                            <div
                                className="
                                    mx-auto my-auto
                                    w-full max-w-[1600px]
                                "
                            >
                                <SlideLayout
                                    slide={slide}
                                    active={isActive}
                                    shouldLoad={Math.abs(index - current) <= 1}
                                    goTo={goTo}
                                />
                            </div>
                        </section>
                    );
                })}
            </div>
            <SideNavigation
                current={current}
                goTo={goTo}
            />
            <SwipeHint />
            <p
                className="sr-only"
                aria-live="polite"
            >
                Sección {current + 1} de {total}:{" "}
                {active.shortTitle}
            </p>
        </div>
    );
}
