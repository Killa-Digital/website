import Link from 'next/link';
import type { CSSProperties } from 'react';

import { ProjectGallery } from './ProjectGallery';
import {
  CATEGORIES,
  Project,
  STATUS,
} from '@/app/components/public/projects/Projects.data';
import { Icon } from '@/app/components/public/projects/ProjectIcons';

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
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
