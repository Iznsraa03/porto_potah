'use client';
import { useCallback, useState } from 'react';
import { SectionTitle } from '@/components/atoms/SectionTitle/SectionTitle';
import { ProjectCard } from '@/components/molecules/ProjectCard/ProjectCard';
import { ProjectModal } from '@/components/molecules/ProjectModal/ProjectModal';
import { Button } from '@/components/atoms/Button/Button';
import { FaGithub } from 'react-icons/fa';
import { projects, type Project } from '@/data';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <>
      <section
        id="projects"
        className="border-t border-hairline px-6 py-24 sm:px-16"
        aria-labelledby="projects-heading"
      >
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            id="projects-heading"
            title="Projects"
            subtitle="Things I have built and am building, from event tools to booking systems."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>

          <div className="mt-12">
            <Button
              href="https://github.com/Iznsraa03"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
            >
              <FaGithub aria-hidden="true" className="h-4 w-4" />
              More on GitHub
            </Button>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </>
  );
}
