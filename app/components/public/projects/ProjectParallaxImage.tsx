'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ProjectImage } from '@/app/components/public/projects/Projects.data';
import { Icon } from '@/app/components/public/projects/ProjectIcons';

let parallaxDefinePromise: Promise<unknown> | null = null;

function ensureParallaxDefined() {
  if (!parallaxDefinePromise) {
    parallaxDefinePromise = import('img-auto-parallax/define');
  }
  return parallaxDefinePromise;
}

export function ProjectScreenshot({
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

export function ProjectParallaxStage({
  image,
  onLoad,
}: {
  image: ProjectImage;
  onLoad?: (width: number, height: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    if (prefersReducedMotion || !isDesktop) return;

    let cancelled = false;
    const node = containerRef.current;
    if (!node) return;

    // Solo carga WebGPU/parallax cuando la tarjeta entra en pantalla
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          ensureParallaxDefined()
            .then(() => {
              if (!cancelled) setEnabled(true);
            })
            .catch(() => {
              // Si el navegador no soporta WebGPU/WebGL, mantiene ProjectScreenshot
            });
        }
      },
      { rootMargin: '150px' }
    );

    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {enabled ? (
        <img-auto-parallax
          src={image.src}
          alt={image.alt}
          width={1920}
          height={900}
          focus-blur="0.25"
          focus-blur-on="hover"
          smoothing="300"
          idle="sway"
          className="block h-full w-full object-contain"
        />
      ) : (
        <ProjectScreenshot
          image={image}
          sizes="(max-width: 1023px) 90vw, 50vw"
          onLoad={onLoad}
          className="object-contain transition-transform duration-500 group-hover/preview:scale-[1.015]"
        />
      )}
    </div>
  );
}
