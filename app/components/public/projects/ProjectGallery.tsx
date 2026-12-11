'use client';

import {
  type PointerEvent,
  useEffect,
  useRef,
  useState,
  type WheelEvent,
} from 'react';
import { Project } from '@/app/components/public/projects/Projects.data';
import {
  controlButton,
  Icon,
} from '@/app/components/public/projects/ProjectIcons';
import {
  ProjectParallaxStage,
  ProjectScreenshot,
} from '@/app/components/public/projects/ProjectParallaxImage';

export function ProjectGallery({ project }: { project: Project }) {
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

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = thumbsContainerRef.current;
    const activeThumb = thumbRefs.current[activeImage];
    if (!container || !activeThumb) return;

    const targetLeft =
      activeThumb.offsetLeft -
      container.clientWidth / 2 +
      activeThumb.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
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
                <ProjectParallaxStage
                  image={current}
                  onLoad={(width, height) =>
                    setRatios((previous) => ({
                      ...previous,
                      [current.src]: `${width} / ${height}`,
                    }))
                  }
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
