import Image from 'next/image';
import { LuFolder } from 'react-icons/lu';
import { TechBadge } from '@/components/atoms/Badge/Badge';
import { ProjectStatus } from '@/components/atoms/ProjectStatus/ProjectStatus';
import type { Project } from '@/data';

interface ProjectPanelProps {
  project: Project;
  index: number;
  onOpen: () => void;
}

export function ProjectPanel({ project, index, onOpen }: ProjectPanelProps) {
  return (
    <article
      id={`project-${project.id}`}
      className="group relative grid h-full overflow-hidden rounded-2xl border border-hairline bg-surface transition-colors duration-150 ease-out hover:border-hairline-strong focus-within:border-hairline-strong lg:grid-cols-[3fr_2fr]"
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-hairline bg-surface-raised lg:aspect-auto lg:min-h-[420px] lg:border-b-0 lg:border-r">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            className="object-cover object-left-top"
            sizes="(max-width: 1024px) 100vw, 660px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-muted">
            <LuFolder aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="flex flex-col p-6 lg:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <span className="font-mono text-sm tabular-nums text-text-muted">
            {String(index + 1).padStart(2, '0')}
          </span>
          {project.status && <ProjectStatus status={project.status} />}
        </div>

        <h3 className="text-2xl font-medium tracking-tight text-text-primary">
          {/* Stretched button: the whole panel opens the details, and it is reachable by keyboard */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TechBadge key={tag} text={tag} />
          ))}
        </div>

        <p className="mt-6 flex items-center gap-2 text-sm text-text-muted transition-colors duration-150 group-hover:text-text-primary">
          View details
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </p>
      </div>
    </article>
  );
}
