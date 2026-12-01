'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { TechBadge } from '@/components/atoms/Badge/Badge';
import { ProjectStatus } from '@/components/atoms/ProjectStatus/ProjectStatus';
import type { Project } from '@/data';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll, move focus into the dialog and return it on close
  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus();
    };
  }, [project]);

  // Escape closes, Tab stays inside the dialog
  useEffect(() => {
    if (!project) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !cardRef.current) return;

      const focusable = cardRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [project, onClose]);

  if (!project) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="project-modal-overlay fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="project-modal-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-hairline-strong bg-surface shadow-2xl shadow-black/50"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-hairline-strong bg-surface-raised text-text-secondary transition-colors duration-150 hover:text-text-primary"
        >
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {project.image && (
          <div className="relative aspect-video w-full overflow-hidden border-b border-hairline">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 672px) 100vw, 672px"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          {project.status && <ProjectStatus status={project.status} className="mb-4" />}

          <h2 id="project-modal-title" className="mb-3 text-2xl font-medium tracking-tight text-text-primary">
            {project.title}
          </h2>

          <p className="mb-8 text-base leading-relaxed text-text-secondary">
            {project.longDescription || project.description}
          </p>

          <h3 className="mb-3 text-sm text-text-muted">Tech stack</h3>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechBadge key={tag} text={tag} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
