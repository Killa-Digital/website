'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  type CSSProperties,
  type TouchEvent,
  useEffect,
  useRef,
  useState,
  type WheelEvent,
} from 'react';

import {
  SERVICES,
  type Shape,
  SLIDE_IDS,
  type SlideMeta,
  SLIDES,
  SYSTEM_FEATURES,
  type VisualAsset,
} from '@/app/components/public/slides/Slides.data';

import { useSlideNavigation } from '@/app/components/public/slides/useSlideNavigation';

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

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

        .k-showcase {
            position: fixed;
            inset: 0;
            height: 100dvh;
            overflow: hidden;
            overscroll-behavior: none;
        }

        .k-track {
            position: absolute;
            top: 84px;
            bottom: calc(112px + env(safe-area-inset-bottom, 0px));
            height: auto;
            will-change: transform;
            transition-duration: 380ms;
        }

        .k-scroll {
            min-height: 0;
            overscroll-behavior-y: contain;
            touch-action: pan-y;
            padding-top: 12px;
            padding-bottom: 24px;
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
            transition: opacity .22s ease;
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
    
    @keyframes k-scroll-nudge {
        0%, 100% {
            transform: translateY(0);
            opacity: 0.75;
        }
    
        50% {
            transform: translateY(3px);
            opacity: 1;
        }
    }
    
    .k-scroll-nudge {
        animation: k-scroll-nudge 1.5s ease-in-out infinite;
    }
    
    @media (prefers-reduced-motion: reduce) {
        .k-scroll-nudge {
            animation: none;
        }
    }
`;

const stag = (index: number) =>
  ({
    '--i': index,
  }) as CSSProperties;

const ANIMATIONS: Record<
  NonNullable<VisualAsset['animation']>,
  CSSProperties
> = {
  float: {
    animationName: 'k-float',
    animationDuration: '6s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },

  'float-slow': {
    animationName: 'k-float-slow',
    animationDuration: '9s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },

  pulse: {
    animationName: 'k-pulse',
    animationDuration: '4s',
    animationTimingFunction: 'ease-in-out',
    animationIterationCount: 'infinite',
  },

  none: {
    animationName: 'none',
  },
};

function Morph({ shapes }: { shapes: readonly Shape[] }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {shapes.map((shape, index) => (
        <div
          key={index}
          className="k-morph absolute top-0 left-0 h-[26rem] w-[26rem] lg:h-[36rem] lg:w-[36rem] 2xl:h-[44rem] 2xl:w-[44rem]"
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
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="k-ambient-heavy absolute -top-[30%] -right-[10%] h-[650px] w-[650px] rounded-full bg-white/[0.07] blur-[120px]" />

      <div className="k-ambient-heavy absolute -bottom-[40%] -left-[10%] h-[650px] w-[650px] rounded-full bg-black/15 blur-[130px]" />

      <div className="k-ambient-heavy k-noise absolute inset-0" />
      <div
        className="k-ambient-heavy absolute top-0 right-0 h-full w-[55%] opacity-[0.045]"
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
          backgroundSize: '64px 64px',
          maskImage: `
                        linear-gradient(
                            to right,
                            transparent,
                            black
                        )
                    `,
        }}
      />
      <div className="absolute -top-28 -right-28 hidden h-96 w-96 rounded-full border border-white/10 lg:block" />

      <div className="absolute -top-40 -right-40 hidden h-[480px] w-[480px] rounded-full border border-white/[0.07] lg:block" />
    </div>
  );
}

// Tailwind widths in Slides.data are percentages of the artwork container.
function getAssetSizes(asset: VisualAsset, compact: boolean) {
  const match = asset.className.match(/(?:^|\s)w-\[(\d+(?:\.\d+)?)%]/);
  const fraction = match ? Number(match[1]) / 100 : 1;
  const mobileMax = compact ? 300 : 400;
  const mobileVw = compact ? 78 : 88;
  return `(max-width: 640px) min(${Math.ceil(mobileVw * fraction)}vw, ${Math.ceil(mobileMax * fraction)}px), (max-width: 1023px) ${Math.ceil(mobileMax * fraction)}px, (max-width: 1535px) 48vw, 720px`;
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
      className={`k-visual relative isolate mx-auto aspect-square w-full ${
        compact
          ? 'max-w-[260px] sm:max-w-[310px] lg:max-w-[min(410px,40dvh)] 2xl:max-w-[min(470px,43dvh)]'
          : 'max-w-[340px] sm:max-w-[400px] lg:max-w-[min(575px,55dvh)] 2xl:max-w-[min(660px,59dvh)]'
      }`}
    >
      <div
        aria-hidden="true"
        className="k-ambient-heavy absolute inset-[15%] rounded-full bg-white/10 blur-[65px]"
      />
      <div
        aria-hidden="true"
        className="k-fx absolute inset-[3%] rounded-full border border-dashed border-white/20"
        style={{
          animation: active ? 'k-orbit 90s linear infinite' : 'none',
        }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-white/70" />

        <span className="absolute -bottom-1 left-1/2 h-2 w-2 rounded-full bg-white/40" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full border border-white/10"
      />
      {shouldLoad &&
        slide.visuals.map((asset, index) => (
          <div key={asset.src} className={`absolute ${asset.className}`}>
            <div
              className="k-fx"
              style={{
                ...ANIMATIONS[active ? (asset.animation ?? 'none') : 'none'],
                animationDelay: `${asset.delay ?? 0}s`,
              }}
            >
              <Image
                src={asset.src}
                alt={asset.alt}
                width={asset.width}
                height={asset.height}
                sizes={getAssetSizes(asset, compact)}
                unoptimized={process.env.NODE_ENV === 'development'}
                priority={slide.id === 'hero' && index === 0}
                loading={
                  slide.id === 'hero' && index === 0 ? undefined : 'lazy'
                }
                draggable={false}
                className="k-asset pointer-events-none h-auto w-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.18)] select-none"
              />
            </div>
          </div>
        ))}
      <div
        aria-hidden="true"
        className="k-fx absolute top-[12%] left-[7%] h-3 w-3 rotate-45 rounded-[2px] bg-white/80"
        style={{
          animation: active ? 'k-pulse 4s ease-in-out infinite' : 'none',
        }}
      />

      <div
        aria-hidden="true"
        className="absolute right-[6%] bottom-[16%] h-2 w-2 rounded-full bg-white/60"
      />
    </div>
  );
}

function ArrowIcon({ className = '' }: { className?: string }) {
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

const primaryButton =
  'group inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold tracking-normal transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-base';

function Heading({
  slide,
  className = '',
}: {
  slide: SlideMeta;
  className?: string;
}) {
  const Title = slide.id === 'hero' ? 'h1' : 'h2';
  return (
    <header className={`k-item ${className}`} style={stag(0)}>
      <p className="mb-2 text-xs font-semibold tracking-normal text-white/85 uppercase lg:mb-2.5 lg:text-sm">
        {slide.tag}
      </p>
      <Title className="text-[clamp(2.1rem,3.8vw,4.35rem)] leading-[1.06] font-bold tracking-[-0.02em]">
        {slide.title} <span className={slide.accentClass}>{slide.accent}</span>
      </Title>
      <p className="mt-2 text-base tracking-normal text-white/90 lg:mt-2.5 lg:text-lg">
        {slide.text}
      </p>
    </header>
  );
}

function Action({
  slide,
  text,
  href,
}: {
  slide: SlideMeta;
  text?: string;
  href?: string;
}) {
  return (
    <Link
      href={href ?? slide.ctaPrimary.href}
      className={`${primaryButton} ${slide.inkClass}`}
    >
      {text ?? slide.ctaPrimary.text}
      <ArrowIcon className="hidden h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 xl:block" />
    </Link>
  );
}

const tile =
  'k-tile rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-md lg:p-4';
const split = 'grid items-center gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-10';

type LayoutProps = {
  slide: SlideMeta;
  active: boolean;
  shouldLoad: boolean;
  goTo: (index: number) => void;
};

function SlideLayout({ slide, active, shouldLoad, goTo }: LayoutProps) {
  const [feature, setFeature] = useState(0);
  const [project, setProject] = useState<string>('');
  const visual = (
    <SlideVisual slide={slide} active={active} shouldLoad={shouldLoad} />
  );
  switch (slide.id) {
    case 'hero':
      return (
        <div className="space-y-4 lg:space-y-5">
          <div className={split}>
            <div className="space-y-4 lg:space-y-5">
              <Heading slide={slide} />
              <Action slide={slide} />
            </div>
            {visual}
          </div>
          <nav
            aria-label="Explorar servicios"
            className="k-item grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4"
            style={stag(1)}
          >
            {SERVICES.map((service) => (
              <button
                type="button"
                key={service.id}
                onClick={() => {
                  const index = SLIDE_IDS.indexOf(service.id);
                  if (index >= 0) goTo(index);
                }}
                className={`${tile} group text-left tracking-normal transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white`}
              >
                <span className="flex items-center justify-between gap-2 text-sm font-semibold lg:text-base">
                  {service.label}
                  <ArrowIcon
                    className={`hidden h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 xl:block ${
                      active ? 'text-[var(--card-color)]' : 'text-white/50'
                    }`}
                  />
                </span>
                <span className="mt-1 block text-xs text-white/80 lg:text-sm">
                  {service.detail}
                </span>
              </button>
            ))}
          </nav>
        </div>
      );
    case 'web':
      return (
        <div className={split}>
          <div className="order-2 lg:order-1">{visual}</div>
          <div className="order-1 space-y-4 lg:order-2 lg:space-y-5">
            <Heading slide={slide} />
            <div className="k-item" style={stag(1)}>
              <Action slide={slide} />
            </div>
          </div>
        </div>
      );
    case 'sistemas':
      return (
        <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="order-1 space-y-4 lg:space-y-5">
            <Heading slide={slide} />
            <div className="k-item grid gap-2" style={stag(1)}>
              {SYSTEM_FEATURES.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-expanded={feature === index}
                  onClick={() => setFeature(index)}
                  className={`${tile} py-3 text-left tracking-normal transition focus-visible:outline-2 focus-visible:outline-white ${feature === index ? 'bg-white/25' : 'hover:bg-white/15'}`}
                >
                  <span className="flex items-center justify-between gap-3 text-base font-semibold lg:text-lg">
                    {item.title}
                    <span aria-hidden="true">
                      {feature === index ? '−' : '+'}
                    </span>
                  </span>
                  {feature === index && (
                    <span className="mt-1 block text-xs text-white/90 lg:text-sm">
                      {item.text}
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="k-item pt-1" style={stag(2)}>
              <Action slide={slide} />
            </div>
          </div>
          <div className="order-2">{visual}</div>
        </div>
      );
    case 'ecommerce':
      return (
        <div className={split}>
          <div className="order-2 lg:order-1">{visual}</div>
          <div className="order-1 space-y-4 lg:order-2 lg:space-y-5">
            <Heading slide={slide} />
            <div className="k-item flex flex-wrap gap-2" style={stag(1)}>
              {(slide.chips ?? []).map((item, i) => (
                <span
                  key={item}
                  className="rounded-full border border-white/25 px-3.5 py-2 text-xs font-medium tracking-normal lg:text-sm"
                >
                  {String(i + 1).padStart(2, '0')} · {item}
                </span>
              ))}
            </div>
            <Action slide={slide} />
          </div>
        </div>
      );
    case 'biometricos':
      return (
        <div className={split}>
          <div className="order-1 space-y-4 lg:space-y-5">
            <Heading slide={slide} />
            <div
              className="k-item grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3"
              style={stag(1)}
            >
              <div className={`${tile} text-left tracking-normal`}>
                <p className="text-xs font-medium text-white/85">
                  01 · IDENTIFICA
                </p>
                <p className="mt-1.5 text-base font-semibold lg:text-lg">
                  Reconocimiento facial
                </p>
              </div>
              <div className={`${tile} text-left tracking-normal`}>
                <p className="text-xs font-medium text-white/85">
                  02 · REGISTRA
                </p>
                <p className="mt-1.5 text-base font-semibold lg:text-lg">
                  Asistencia ✓
                </p>
              </div>
            </div>
            <div className="k-item pt-1" style={stag(2)}>
              <Action slide={slide} />
            </div>
          </div>
          <div className="order-2">{visual}</div>
        </div>
      );
    case 'cta':
      return (
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <Heading slide={slide} />
          <fieldset
            className="k-item grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3"
            style={stag(1)}
          >
            <legend className="sr-only">Selecciona tu tipo de proyecto</legend>
            {[...SERVICES.map((s) => s.label), 'Otra idea'].map((label) => (
              <label
                key={label}
                className={`${tile} flex cursor-pointer items-center gap-2.5 text-left text-sm font-semibold tracking-normal lg:text-base ${project === label ? 'bg-white/25 ring-2 ring-white' : 'hover:bg-white/20'}`}
              >
                <input
                  type="radio"
                  name="killa-project"
                  value={label}
                  checked={project === label}
                  onChange={() => setProject(label)}
                  className="accent-white"
                />
                {label}
              </label>
            ))}
          </fieldset>
          <Action
            slide={slide}
            href={
              project
                ? `/contacto?proyecto=${encodeURIComponent(project)}`
                : '/contacto'
            }
          />
        </div>
      );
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
      className="absolute top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex xl:right-8"
    >
      {SLIDES.map((slide, index) => (
        <button
          key={slide.id}
          type="button"
          onClick={() => goTo(index)}
          aria-label={`Ir a ${slide.shortTitle}`}
          aria-current={current === index ? 'step' : undefined}
          className="group relative flex h-5 w-5 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
        >
          <span
            className={`w-1.5 rounded-full transition-all duration-500 ${
              current === index
                ? 'h-6 bg-white'
                : 'h-1.5 bg-white/35 group-hover:bg-white'
            }`}
          />
          <span className="pointer-events-none absolute right-8 rounded-lg bg-black/25 px-3 py-1.5 text-xs font-medium tracking-normal whitespace-nowrap opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {slide.shortTitle}
          </span>
        </button>
      ))}
    </nav>
  );
}

function SwipeHintContent({
  current,
  total,
  shortTitle,
  hasScrolled,
  goTo,
}: {
  current: number;
  total: number;
  shortTitle: string;
  hasScrolled: boolean;
  goTo: (index: number) => void;
}) {
  const [timerExpired, setTimerExpired] = useState(false);
  const [showSectionTitle, setShowSectionTitle] = useState(true);

  useEffect(() => {
    const hintTimer = window.setTimeout(() => {
      setTimerExpired(true);
    }, 2400);

    const titleTimer = window.setTimeout(() => {
      setShowSectionTitle(false);
    }, 2800);

    return () => {
      window.clearTimeout(hintTimer);
      window.clearTimeout(titleTimer);
    };
  }, []);

  const showScrollHint = !timerExpired && !hasScrolled;

  const handleStep = (target: number) => {
    setTimerExpired(true);
    setShowSectionTitle(true);
    goTo(target);
  };

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[calc(68px+env(safe-area-inset-bottom,0px))] z-30 flex flex-col items-center justify-center gap-1.5 lg:hidden">
      {/* Nombre de la sección flotando temporalmente encima del indicador 1/6 */}
      <div
        aria-hidden="true"
        className={`rounded-lg bg-black/25 px-3 py-1 text-xs font-medium tracking-normal whitespace-nowrap text-white backdrop-blur-md transition-all duration-300 ${
          showSectionTitle
            ? 'translate-y-0 opacity-100'
            : 'translate-y-1 opacity-0'
        }`}
      >
        {shortTitle}
      </div>

      {/* Cápsula principal: pasa suavemente de "Desliza ↓" a "< 1/6 >" */}
      <div className="pointer-events-auto relative inline-flex h-8 items-center justify-center rounded-full border border-white/15 bg-black/25 px-3 text-white/90 backdrop-blur-sm transition-all duration-500">
        {/* Fase 1: Flechita suave hacia abajo */}
        <div
          aria-hidden={!showScrollHint}
          className={`flex items-center gap-1.5 transition-all duration-500 ${
            showScrollHint
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none absolute -translate-y-1 opacity-0'
          }`}
        >
          <span className="text-[11px] font-medium tracking-normal">
            Desliza
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="k-scroll-nudge h-3.5 w-3.5 shrink-0"
          >
            <path d="M12 5v14" />
            <path d="m18 13-6 6-6-6" />
          </svg>
        </div>

        {/* Fase 2: Flechas a ambos lados + 1/6 en el medio */}
        <div
          aria-hidden={showScrollHint}
          className={`flex items-center gap-2 transition-all duration-500 ${
            !showScrollHint
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none absolute translate-y-1 opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={() => current > 0 && handleStep(current - 1)}
            disabled={current === 0}
            aria-label="Sección anterior"
            className="flex h-6 w-6 items-center justify-center rounded-full transition-opacity disabled:opacity-30"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 shrink-0"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <span className="min-w-[2.2rem] text-center text-[11px] font-semibold tracking-normal tabular-nums">
            {current + 1}/{total}
          </span>

          <button
            type="button"
            onClick={() => current < total - 1 && handleStep(current + 1)}
            disabled={current === total - 1}
            aria-label="Siguiente sección"
            className="flex h-6 w-6 items-center justify-center rounded-full transition-opacity disabled:opacity-30"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 shrink-0"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export function LandingShowcase() {
  const { current, goTo, total } = useSlideNavigation(SLIDE_IDS);
  const [scrolledSlide, setScrolledSlide] = useState<number | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const touchStartRef = useRef<{
    x: number;
    y: number;
    slideAtStart: number;
  } | null>(null);

  const active = SLIDES[current];
  const hasScrolled = scrolledSlide === current;

  useEffect(() => {
    const activeSection = sectionRefs.current[current];
    if (activeSection) {
      activeSection.scrollTop = 0;
    }
  }, [current]);

  const isCompactViewport = () =>
    typeof window !== 'undefined' && window.innerWidth < 1024;

  // En móvil/tablet, evita que el scroll vertical de rueda/trackpad cambie de slide
  const handleWheelCapture = (e: WheelEvent<HTMLDivElement>) => {
    if (!isCompactViewport()) return;
    if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
      e.stopPropagation();
    }
  };

  const handleTouchStartCapture = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      slideAtStart: current,
    };
  };

  const handleTouchMoveCapture = (e: TouchEvent<HTMLDivElement>) => {
    if (
      !isCompactViewport() ||
      !touchStartRef.current ||
      e.touches.length !== 1
    )
      return;
    const touch = e.touches[0];
    const dx = Math.abs(touch.clientX - touchStartRef.current.x);
    const dy = Math.abs(touch.clientY - touchStartRef.current.y);

    // Si es desplazamiento vertical, bloquea propagación para que solo haga scroll interno
    if (dy >= dx) {
      e.stopPropagation();
    }
  };

  const handleTouchEndCapture = (e: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length !== 1) return;

    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (isCompactViewport()) {
      // Bloquea cualquier listener global de touch en móvil/tablet y maneja solo el swipe horizontal
      e.stopPropagation();

      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        if (dx < 0 && current < total - 1) {
          goTo(current + 1);
        } else if (dx > 0 && current > 0) {
          goTo(current - 1);
        }
      }
    }
  };

  return (
    <div
      onWheelCapture={handleWheelCapture}
      onTouchStartCapture={handleTouchStartCapture}
      onTouchMoveCapture={handleTouchMoveCapture}
      onTouchEndCapture={handleTouchEndCapture}
      className={`k-showcase relative isolate h-dvh min-h-dvh w-full overflow-hidden text-white transition-colors duration-700 ease-in-out motion-reduce:transition-none ${active.bgClass}`}
    >
      <style>{CSS}</style>
      <Morph shapes={active.shapes} />
      <AmbientDetails />
      <div
        className="k-track relative z-10 flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none"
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
              ref={(el) => {
                sectionRefs.current[index] = el;
              }}
              id={slide.id}
              data-active={isActive}
              inert={!isActive}
              aria-label={slide.shortTitle}
              onScroll={(e) => {
                if (isActive && e.currentTarget.scrollTop > 16) {
                  setScrolledSlide(index);
                }
              }}
              className="k-scroll relative flex h-full min-h-0 w-full shrink-0 overflow-x-hidden overflow-y-auto px-5 pt-24 pb-28 sm:px-10 lg:px-16 lg:pt-24 lg:pb-20 xl:px-24"
            >
              <div className="mx-auto my-0 w-full max-w-[1440px] lg:my-auto">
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
      <SideNavigation current={current} goTo={goTo} />
      <SwipeHintContent
        key={current}
        current={current}
        total={total}
        shortTitle={active.shortTitle}
        hasScrolled={hasScrolled}
        goTo={goTo}
      />
      <p className="sr-only" aria-live="polite">
        Sección {current + 1} de {total}: {active.shortTitle}
      </p>
    </div>
  );
}
