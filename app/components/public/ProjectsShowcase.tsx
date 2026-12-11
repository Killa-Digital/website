'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
  type WheelEvent,
} from 'react';

type Category = 'web' | 'sistemas' | 'ecommerce' | 'biometricos';

type ProjectImage = {
  src: string;
  alt: string;
  label: string;
  aspectRatio?: string;
};

type Project = {
  id: string;
  title: string;
  category: Category;
  status: 'production' | 'development' | 'completed';
  description: string;
  features: string[];
  url: string | null;
  color: string;
  images: ProjectImage[];
};

const CATEGORIES: Record<Category, string> = {
  web: 'Desarrollo web',
  sistemas: 'Sistemas web',
  ecommerce: 'Tiendas online',
  biometricos: 'Control de asistencia',
};

const STATUS = {
  production: {
    label: 'En producción',
    badgeClass: 'border-emerald-300/30 bg-emerald-400/15 text-emerald-100',
  },
  development: {
    label: 'En desarrollo',
    badgeClass: 'border-amber-300/30 bg-amber-400/15 text-amber-100',
  },
  completed: {
    label: 'Completado',
    badgeClass: 'border-sky-300/30 bg-sky-400/15 text-sky-100',
  },
} as const;

const PROJECTS: Project[] = [
  {
    id: 'im-shop',
    title: 'IM SHOP',
    category: 'ecommerce',
    status: 'production',
    description:
      'Una plataforma de recargas digitales diseñada para ofrecer una experiencia de compra sencilla, agilizar la gestión de pedidos y centralizar las operaciones del negocio.',
    features: [
      'Catálogo de recargas digitales',
      'Integración con servicios externos',
      'Gestión y validación de pagos',
      'Notificaciones automáticas',
      'Panel administrativo privado',
      'Historial de pedidos',
    ],
    url: 'https://www.imshop.games/',
    color: '#DC2626',
    images: [
      {
        src: '/projects/im-shop/home.webp',
        alt: 'Página principal de IM SHOP',
        label: 'Página principal',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/im-shop/catalog.webp',
        alt: 'Catálogo de productos de IM SHOP',
        label: 'Catálogo de productos',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/im-shop/checkout.webp',
        alt: 'Proceso de compra de IM SHOP',
        label: 'Proceso de compra',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/im-shop/dashboard.webp',
        alt: 'Panel administrativo de IM SHOP',
        label: 'Panel administrativo',
        aspectRatio: '1920 / 900',
      },
    ],
  },
  {
    id: 'killa-digital',
    title: 'Killa Digital Workspace',
    category: 'sistemas',
    status: 'production',
    description:
      'Nuestra propia plataforma de gestión comercial, que conecta la página corporativa con un espacio de trabajo privado para centralizar clientes, solicitudes y presupuestos, con control de acceso y trazabilidad de operaciones.',
    features: [
      'Web corporativa integrada',
      'Dashboard de gestión comercial',
      'Gestión de clientes y solicitudes',
      'Seguimiento de presupuestos',
      'Acceso seguro con doble factor',
      'Historial de actividad',
    ],
    url: 'https://killa.digital/',
    color: '#7C3AED',
    images: [
      {
        src: '/projects/killa-digital/home.webp',
        alt: 'Página corporativa de Killa Digital',
        label: 'Página corporativa',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/dashboard.webp',
        alt: 'Dashboard de Killa Digital Workspace',
        label: 'Dashboard',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/pedidos.webp',
        alt: 'Gestión de solicitudes',
        label: 'Solicitudes',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/clientes.webp',
        alt: 'Gestión de clientes',
        label: 'Clientes',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/actividad.webp',
        alt: 'Historial de actividad',
        label: 'Actividad',
        aspectRatio: '1920 / 900',
      },
    ],
  },
];

const PROJECT_INDEX = new Map(
  PROJECTS.map((project, index) => [project.id, index])
);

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
        animation: pj-enter .75s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .pj-image {
        animation: pj-image .45s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .pj-morph {
        animation: pj-morph 20s ease-in-out infinite;
    }

    .pj-thumbs {
        scrollbar-width: thin;
        scrollbar-color: rgba(186, 230, 253, 0.35) rgba(255, 255, 255, 0.06);
    }

    .pj-thumbs::-webkit-scrollbar {
        height: 4px;
    }

    .pj-thumbs::-webkit-scrollbar-track {
        background: rgba(255, 255, 255, 0.06);
        border-radius: 9999px;
    }

    .pj-thumbs::-webkit-scrollbar-thumb {
        background: rgba(186, 230, 253, 0.35);
        border-radius: 9999px;
    }

    .pj-thumbs::-webkit-scrollbar-thumb:hover {
        background: rgba(186, 230, 253, 0.65);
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

    .pj-project-layout {
        grid-template-columns: minmax(0, 1fr);
    }

    @media (min-width: 1024px) {
        .pj-project-layout {
            grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
        }
    }
`;

type IconName =
  | 'arrow'
  | 'left'
  | 'right'
  | 'check'
  | 'expand'
  | 'close'
  | 'image'
  | 'layers'
  | 'zoomIn'
  | 'zoomOut'
  | 'flip'
  | 'rotate'
  | 'reset';

const ICON_PATHS: Record<IconName, ReactNode> = {
  arrow: <path d="M7 17 17 7M7 7h10v10" />,
  left: <path d="m14 6-6 6 6 6" />,
  right: <path d="m10 6 6 6-6 6" />,
  check: <path d="m5 12 4 4L19 6" />,
  expand: (
    <>
      <path d="M8 3H3v5M16 3h5v5" />
      <path d="M21 16v5h-5M3 16v5h5" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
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
  zoomIn: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
    </>
  ),
  zoomOut: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35M8 11h6" />
    </>
  ),
  flip: (
    <>
      <path d="M12 3v18" />
      <path d="m8 7-5 5 5 5V7Z" />
      <path d="m16 7 5 5-5 5V7Z" />
    </>
  ),
  rotate: (
    <>
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </>
  ),
  reset: (
    <>
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </>
  ),
};

function Icon({
  name,
  className = 'h-4 w-4',
}: {
  name: IconName;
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
      {ICON_PATHS[name]}
    </svg>
  );
}

function ProjectsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <div className="pj-morph absolute -top-64 -right-48 h-[750px] w-[750px] bg-sky-400/25 lg:h-[900px] lg:w-[900px]" />

      <div className="absolute -bottom-64 -left-48 h-[600px] w-[600px] rotate-12 rounded-[38%] bg-sky-950/25" />

      <div className="absolute top-20 right-0 h-[500px] w-[500px] rounded-full bg-white/[0.08] blur-[130px]" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(white 1px, transparent 1px),
            linear-gradient(90deg, white 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to left, black, transparent)',
        }}
      />

      <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full border border-white/10" />

      <div className="absolute -top-28 -right-28 h-[400px] w-[400px] rounded-full border border-white/10" />
    </div>
  );
}

const controlButton =
  'flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-slate-950/65 text-white/90 backdrop-blur-md transition-all duration-200 hover:border-white/40 hover:bg-white hover:text-slate-950 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-9 sm:w-9';

function ProjectScreenshot({
  image,
  className = '',
  sizes,
  onLoad,
}: {
  image: ProjectImage;
  className?: string;
  sizes: string;
  onLoad?: (width: number, height: number) => void;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-900 p-4 text-center text-white/55">
        <Icon name="image" className="h-7 w-7" />
        <span className="text-xs tracking-normal">Imagen no disponible</span>
      </div>
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      unoptimized={process.env.NODE_ENV === 'development'}
      onLoad={(event) => {
        const { naturalWidth, naturalHeight } = event.currentTarget;
        if (naturalWidth && naturalHeight) {
          onLoad?.(naturalWidth, naturalHeight);
        }
        setLoaded(true);
      }}
      onError={() => setFailed(true)}
      draggable={false}
      className={`${className} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

function ProjectGallery({ project }: { project: Project }) {
  const [activeImage, setActiveImage] = useState(0);
  const [ratios, setRatios] = useState<Record<string, string>>({});

  // Estados del visor interactivo (zoom, pan, volteo y rotación)
  const [zoom, setZoom] = useState(1);
  const [flipped, setFlipped] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragOriginRef = useRef<{
    pointerX: number;
    pointerY: number;
    panX: number;
    panY: number;
  } | null>(null);

  const thumbsContainerRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);

  const total = project.images.length;
  const current = project.images[activeImage];

  const resetTransform = () => {
    setZoom(1);
    setFlipped(false);
    setRotation(0);
    setPan({ x: 0, y: 0 });
  };

  const selectImage = (index: number) => {
    setActiveImage(index);
    resetTransform();
  };

  const changeImage = (direction: number) => {
    if (total <= 1) return;
    selectImage((activeImage + direction + total) % total);
  };

  // Centra suavemente la miniatura activa en la tira inferior
  useEffect(() => {
    const activeThumb = thumbRefs.current[activeImage];
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [activeImage]);

  const scrollThumbs = (direction: number) => {
    const container = thumbsContainerRef.current;
    if (!container) return;
    container.scrollBy({
      left: direction * 220,
      behavior: 'smooth',
    });
  };

  const updateZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.min(3, Math.max(1, Number((prev + delta).toFixed(2))));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  };

  const handleStageWheel = (event: WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    updateZoom(event.deltaY < 0 ? 0.25 : -0.25);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragOriginRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOriginRef.current) return;
    setPan({
      x:
        dragOriginRef.current.panX +
        (event.clientX - dragOriginRef.current.pointerX),
      y:
        dragOriginRef.current.panY +
        (event.clientY - dragOriginRef.current.pointerY),
    });
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      event.currentTarget.releasePointerCapture(event.pointerId);
      setIsDragging(false);
      dragOriginRef.current = null;
    }
  };

  const openGallery = () => {
    resetTransform();
    dialogRef.current?.showModal();
  };

  const closeGallery = () => {
    dialogRef.current?.close();
    resetTransform();
  };

  const isTransformed =
    zoom !== 1 || flipped || rotation !== 0 || pan.x !== 0 || pan.y !== 0;

  return (
    <div className="min-w-0">
      {/* Marco principal estilo ventana */}
      <div className="group/preview relative overflow-hidden rounded-[24px] border border-white/15 bg-slate-950/60 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        <div className="flex items-center gap-3 border-b border-white/10 bg-slate-900/80 px-4 py-3">
          <div className="flex shrink-0 gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </div>

          <div className="min-w-0 flex-1 truncate rounded-lg bg-white/[0.06] px-3 py-1.5 text-center text-xs tracking-normal text-white/60">
            {project.url
              ? project.url.replace(/^https?:\/\//, '')
              : project.title}
          </div>

          <Icon name="layers" className="h-4 w-4 shrink-0 text-white/45" />
        </div>

        <div
          className="relative isolate w-full overflow-hidden bg-slate-900"
          style={{
            aspectRatio:
              current?.aspectRatio ??
              (current ? ratios[current.src] : undefined) ??
              '16 / 9',
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') {
              event.preventDefault();
              changeImage(-1);
            }

            if (event.key === 'ArrowRight') {
              event.preventDefault();
              changeImage(1);
            }
          }}
        >
          {current ? (
            <>
              <div
                key={current.src}
                onClick={openGallery}
                role="button"
                tabIndex={0}
                aria-label={`Ampliar vista de ${current.label}`}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openGallery();
                  }
                }}
                className="pj-image absolute inset-0 cursor-zoom-in"
              >
                <ProjectScreenshot
                  image={current}
                  sizes="(max-width: 1023px) 90vw, 50vw"
                  onLoad={(width, height) =>
                    setRatios((previous) => ({
                      ...previous,
                      [current.src]: `${width} / ${height}`,
                    }))
                  }
                  className="object-contain transition-transform duration-500 group-hover/preview:scale-[1.015]"
                />
              </div>

              <button
                ref={expandRef}
                type="button"
                onClick={openGallery}
                aria-label="Ampliar y explorar imagen"
                title="Ampliar imagen"
                className={`${controlButton} absolute top-3 right-3 z-20`}
              >
                <Icon name="expand" className="h-4 w-4" />
              </button>

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => changeImage(-1)}
                    aria-label="Imagen anterior"
                    className={`${controlButton} absolute top-1/2 left-2.5 z-20 -translate-y-1/2 opacity-90 sm:left-3 lg:opacity-0 lg:group-hover/preview:opacity-100 lg:focus-visible:opacity-100`}
                  >
                    <Icon name="left" className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => changeImage(1)}
                    aria-label="Imagen siguiente"
                    className={`${controlButton} absolute top-1/2 right-2.5 z-20 -translate-y-1/2 opacity-90 sm:right-3 lg:opacity-0 lg:group-hover/preview:opacity-100 lg:focus-visible:opacity-100`}
                  >
                    <Icon name="right" className="h-4 w-4" />
                  </button>
                </>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pt-10 pb-3">
                <div className="flex items-center justify-between gap-3 tracking-normal">
                  <span className="text-xs font-medium text-white/95">
                    {current.label}
                  </span>

                  <span className="rounded-full border border-white/10 bg-black/45 px-2.5 py-0.5 text-xs font-medium text-white/90 tabular-nums backdrop-blur-md">
                    {activeImage + 1} / {total}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
              <Icon name="image" className="h-10 w-10 text-white/30" />
              <p className="text-sm tracking-normal text-white/65">
                Próximamente, imágenes del proyecto.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Carrusel de miniaturas con flechas laterales estilizadas */}
      {total > 1 && (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollThumbs(-1)}
            aria-label="Desplazar miniaturas a la izquierda"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/85 transition-colors hover:bg-white hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-white"
          >
            <Icon name="left" className="h-3.5 w-3.5" />
          </button>

          <div
            ref={thumbsContainerRef}
            role="group"
            aria-label="Imágenes del proyecto"
            className="pj-thumbs flex flex-1 gap-2 overflow-x-auto pb-1.5"
          >
            {project.images.map((image, index) => {
              const active = activeImage === index;

              return (
                <button
                  key={image.src}
                  ref={(el) => {
                    thumbRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => selectImage(index)}
                  aria-label={`Ver ${image.label}`}
                  aria-pressed={active}
                  className={`group relative aspect-video w-[calc((100%_-_1.5rem)/4)] max-w-[144px] min-w-[76px] shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-slate-900 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    active
                      ? 'border-white opacity-100 shadow-sm'
                      : 'border-white/15 opacity-60 hover:border-white/40 hover:opacity-100'
                  }`}
                >
                  <ProjectScreenshot
                    image={image}
                    sizes="144px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollThumbs(1)}
            aria-label="Desplazar miniaturas a la derecha"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/85 transition-colors hover:bg-white hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-white"
          >
            <Icon name="right" className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {current
          ? `${current.label}, imagen ${activeImage + 1} de ${total}`
          : 'No hay imágenes disponibles'}
      </p>

      {/* Visor modal interactivo (Zoom, Pan, Volteo y Rotación) */}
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
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            changeImage(-1);
          }

          if (event.key === 'ArrowRight') {
            event.preventDefault();
            changeImage(1);
          }

          if (event.key === '+' || event.key === '=') {
            event.preventDefault();
            updateZoom(0.25);
          }

          if (event.key === '-') {
            event.preventDefault();
            updateZoom(-0.25);
          }

          if (event.key === '0') {
            event.preventDefault();
            resetTransform();
          }
        }}
        className="pj-dialog fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-[1400px] overflow-hidden rounded-[24px] border border-white/15 bg-slate-950 p-0 text-white shadow-2xl"
      >
        <div className="flex flex-col">
          {/* Barra superior con controles de imagen */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-900/90 px-4 py-3 tracking-normal sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{project.title}</p>
              <p className="mt-0.5 truncate text-xs text-white/65">
                {current?.label}
              </p>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => updateZoom(-0.25)}
                disabled={zoom <= 1}
                aria-label="Alejar imagen"
                title="Alejar (-)"
                className={controlButton}
              >
                <Icon name="zoomOut" />
              </button>

              <span className="min-w-[3rem] text-center text-xs font-semibold text-white/80 tabular-nums">
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                onClick={() => updateZoom(0.25)}
                disabled={zoom >= 3}
                aria-label="Acercar imagen"
                title="Acercar (+)"
                className={controlButton}
              >
                <Icon name="zoomIn" />
              </button>

              <span className="mx-1 hidden h-4 w-px bg-white/15 sm:inline-block" />

              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                aria-pressed={flipped}
                aria-label="Voltear imagen horizontalmente"
                title="Voltear horizontalmente"
                className={`${controlButton} ${flipped ? 'border-white bg-white text-slate-950' : ''}`}
              >
                <Icon name="flip" />
              </button>

              <button
                type="button"
                onClick={() => setRotation((prev) => (prev + 90) % 360)}
                aria-label="Rotar imagen 90 grados"
                title="Rotar 90°"
                className={controlButton}
              >
                <Icon name="rotate" />
              </button>

              {isTransformed && (
                <button
                  type="button"
                  onClick={resetTransform}
                  aria-label="Restablecer vista original"
                  title="Restablecer (0)"
                  className={controlButton}
                >
                  <Icon name="reset" />
                </button>
              )}

              <span className="mx-1 h-4 w-px bg-white/15" />

              <button
                type="button"
                onClick={closeGallery}
                aria-label="Cerrar galería"
                title="Cerrar (Esc)"
                className={controlButton}
              >
                <Icon name="close" />
              </button>
            </div>
          </div>

          {/* Lienzo interactivo de la imagen */}
          {current && (
            <div
              onWheel={handleStageWheel}
              onDoubleClick={() => {
                if (zoom > 1) {
                  resetTransform();
                } else {
                  setZoom(2);
                }
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative h-[56dvh] w-full touch-none overflow-hidden bg-black select-none sm:h-[70dvh] ${
                zoom > 1
                  ? isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
            >
              <div
                key={current.src}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom}) scaleX(${flipped ? -1 : 1}) rotate(${rotation}deg)`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="relative h-full w-full will-change-transform"
              >
                <ProjectScreenshot
                  image={current}
                  sizes="95vw"
                  className="object-contain"
                />
              </div>
            </div>
          )}

          {/* Navegación inferior del modal */}
          {total > 1 && (
            <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-slate-900/90 px-4 py-3 sm:px-6">
              <span className="hidden text-xs tracking-normal text-white/55 sm:inline">
                Doble clic o rueda para zoom · Arrastra para mover
              </span>

              <div className="mx-auto flex items-center gap-5 sm:mx-0">
                <button
                  type="button"
                  onClick={() => changeImage(-1)}
                  aria-label="Imagen anterior"
                  className={controlButton}
                >
                  <Icon name="left" />
                </button>

                <span className="text-xs font-semibold tracking-normal text-white/85 tabular-nums sm:text-sm">
                  {activeImage + 1} / {total}
                </span>

                <button
                  type="button"
                  onClick={() => changeImage(1)}
                  aria-label="Imagen siguiente"
                  className={controlButton}
                >
                  <Icon name="right" />
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const status = STATUS[project.status];

  return (
    <article
      style={
        {
          '--project-color': project.color,
        } as CSSProperties
      }
      className="pj-enter relative isolate overflow-hidden rounded-[28px] border border-white/20 bg-black/10 shadow-[0_20px_70px_rgba(0,0,0,0.08)] sm:rounded-[36px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -left-32 -z-10 h-80 w-80 rounded-full bg-[var(--project-color)] opacity-[0.12] blur-[110px]"
      />

      <div className="pj-project-layout grid items-center gap-6 p-5 sm:p-8 lg:gap-10 lg:p-10 xl:p-12">
        <ProjectGallery project={project} />

        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3 tracking-normal">
            <span className="text-xs font-medium text-white/65 tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>

            <span className="h-px w-5 bg-white/30" />

            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${status.badgeClass}`}
            >
              {status.label}
            </span>
          </div>

          <h2 className="text-[clamp(1.9rem,3.4vw,3.5rem)] leading-[1.06] font-bold tracking-[-0.02em]">
            {project.title}
          </h2>

          <p className="mt-2.5 text-sm font-semibold tracking-normal text-[#BAE6FD] lg:text-base">
            {CATEGORIES[project.category]}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed tracking-normal text-white/85">
            {project.description}
          </p>

          <div className="mt-6">
            <h3 className="mb-3 text-xs font-semibold tracking-normal text-white/70 uppercase">
              Qué desarrollamos
            </h3>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.07] p-3 tracking-normal transition-colors duration-300 hover:bg-white/10"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#BAE6FD]">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>

                  <span className="text-xs leading-snug font-medium lg:text-sm">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white py-3 pr-3 pl-5 text-sm font-bold tracking-normal text-sky-800 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none lg:text-base"
              >
                {project.id === 'killa-digital'
                  ? 'Ver sitio web'
                  : 'Visitar proyecto'}

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-800 text-white">
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                  />
                </span>
              </a>
            )}

            <Link
              href={`/contacto?proyecto=${encodeURIComponent(project.category)}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold tracking-normal transition-colors duration-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-base"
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

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<Category | 'all'>('all');

  const availableCategories = useMemo(
    () => Array.from(new Set(PROJECTS.map((project) => project.category))),
    []
  );

  const filteredProjects = useMemo(
    () =>
      PROJECTS.filter(
        (project) => filter === 'all' || project.category === filter
      ),
    [filter]
  );

  return (
    <section className="relative isolate min-h-dvh w-full overflow-hidden bg-[#0369A1] text-white">
      <style>{CSS}</style>

      <ProjectsBackground />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-360 flex-col justify-center px-5 pt-28 pb-28 sm:px-8 lg:px-14 lg:pt-28 lg:pb-24">
        <header className="pj-enter mb-7 flex flex-col gap-4 lg:mb-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-3.5 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-normal uppercase backdrop-blur-md">
              Nuestro portafolio
            </span>

            <h1 className="text-[clamp(2.1rem,4vw,4.15rem)] leading-[1.06] font-bold tracking-[-0.02em]">
              Ideas que se convierten
              <span className="block text-[#BAE6FD]">en realidad.</span>
            </h1>
          </div>

          <p className="max-w-md text-base leading-relaxed tracking-normal text-white/85 lg:pb-1 lg:text-lg">
            Conoce las soluciones que hemos construido y cómo transformamos las
            ideas de nuestros clientes en experiencias digitales.
          </p>
        </header>

        {availableCategories.length > 1 && (
          <div
            role="group"
            aria-label="Filtrar proyectos"
            className="mb-5 flex flex-wrap items-center gap-2"
          >
            {(['all', ...availableCategories] as const).map((category) => {
              const active = filter === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold tracking-normal transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5 sm:py-2.5 sm:text-sm ${
                    active
                      ? 'border-white bg-white text-sky-800 shadow-sm'
                      : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {category === 'all' ? 'Todos' : CATEGORIES[category]}
                </button>
              );
            })}
          </div>
        )}

        <div className="mb-3 flex items-center justify-between gap-4 tracking-normal">
          <span
            className="text-xs font-medium text-white/70 sm:text-sm"
            aria-live="polite"
          >
            {filteredProjects.length === 1
              ? '1 proyecto'
              : `${filteredProjects.length} proyectos`}
          </span>

          <span className="hidden text-xs font-medium text-white/55 uppercase sm:block">
            Soluciones reales · Ideas reales
          </span>
        </div>

        <div className="space-y-6 lg:space-y-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={PROJECT_INDEX.get(project.id) ?? 0}
            />
          ))}

          {filteredProjects.length === 0 && (
            <div className="rounded-[28px] border border-white/15 bg-white/10 p-12 text-center">
              <p className="text-base tracking-normal text-white/80">
                Próximamente, nuevos proyectos.
              </p>
            </div>
          )}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-[28px] border border-white/20 bg-white/[0.08] p-6 tracking-normal sm:p-8 lg:mt-10 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-20 h-64 w-64 rotate-12 rounded-[38%] bg-white/[0.06]"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold text-[#BAE6FD] uppercase">
                El próximo puede ser el tuyo
              </p>

              <h2 className="text-2xl leading-tight font-bold tracking-[-0.02em] sm:text-3xl">
                ¿Construimos algo juntos?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Cada negocio tiene una historia diferente. Hagamos que la tuya
                también tenga presencia digital.
              </p>
            </div>

            <Link
              href="/contacto"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white py-3 pr-3 pl-5 text-sm font-bold text-sky-800 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none lg:text-base"
            >
              Iniciar mi proyecto
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-800 text-white">
                <Icon
                  name="arrow"
                  className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
