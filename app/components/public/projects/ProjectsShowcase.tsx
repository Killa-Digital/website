'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { ProjectCard } from './ProjectCard';
import {
  CATEGORIES,
  Category,
  PROJECT_INDEX,
  PROJECTS,
} from '@/app/components/public/projects/Projects.data';
import { Icon } from '@/app/components/public/projects/ProjectIcons';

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
