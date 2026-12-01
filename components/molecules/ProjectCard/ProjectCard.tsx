import Image from 'next/image';
import { LuFolder } from 'react-icons/lu';
import { TechBadge } from '@/components/atoms/Badge/Badge';
import { ProjectStatus } from '@/components/atoms/ProjectStatus/ProjectStatus';
import type { Project } from '@/data';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <article
      id={`project-card-${project.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface transition-colors duration-150 ease-out hover:border-hairline-strong hover:bg-surface-raised focus-within:border-hairline-strong"
    >
      <div className="relative aspect-video w-full overflow-hidden border-b border-hairline bg-surface-raised">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-muted">
            <LuFolder aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {project.status && <ProjectStatus status={project.status} className="mb-3" />}

        <h3 className="mb-2 text-base font-medium leading-snug text-text-primary">
          {/* The button covers the whole card, so the card is clickable and keyboard reachable */}
          <button
            type="button"
            onClick={onClick}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </button>
        </h3>

        <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TechBadge key={tag} text={tag} />
          ))}
        </div>

        <p className="mt-5 flex items-center gap-2 text-sm text-text-muted transition-colors duration-150 group-hover:text-text-primary">
          View details
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </p>
      </div>
    </article>
  );
}
