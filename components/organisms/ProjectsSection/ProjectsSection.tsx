'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub } from 'react-icons/fa';
import { SectionTitle } from '@/components/atoms/SectionTitle/SectionTitle';
import { Button } from '@/components/atoms/Button/Button';
import { ProjectPanel } from '@/components/molecules/ProjectPanel/ProjectPanel';
import { ProjectModal } from '@/components/molecules/ProjectModal/ProjectModal';
import { projects, type Project } from '@/data';

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned horizontal scroll only where it helps: wide screens, and only for
 * people who have not asked for reduced motion. Everyone else gets a plain
 * vertical list with native scrolling.
 */
const PIN_QUERY = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

const pad = (n: number) => String(n).padStart(2, '0');

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const total = projects.length;

  useLayoutEffect(() => {
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!pin || !viewport || !track || total < 2) return;

    const mm = gsap.matchMedia();

    mm.add(PIN_QUERY, () => {
      const panels = Array.from(track.children) as HTMLElement[];
      const distance = () => Math.max(1, track.scrollWidth - viewport.clientWidth);
      // Scroll progress at which each panel sits at the start of the row
      const stops = () => panels.map((panel) => Math.min(1, (panel.offsetLeft - panels[0].offsetLeft) / distance()));

      const setProgress = (progress: number) => {
        const s = stops();
        let active = 0;
        s.forEach((stop, i) => {
          if (Math.abs(stop - progress) < Math.abs(s[active] - progress)) active = i;
        });
        if (counterRef.current) counterRef.current.textContent = pad(active + 1);
        if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.02, progress)})`;
      };

      gsap.set(viewport, { overflow: 'hidden' });

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          snap: {
            snapTo: (value: number) =>
              stops().reduce((best, stop) => (Math.abs(stop - value) < Math.abs(best - value) ? stop : best), 0),
            duration: { min: 0.2, max: 0.5 },
            ease: 'power1.inOut',
            // Snap to the nearest panel, not a velocity-predicted one, so keyboard jumps stay put
            inertia: false,
          },
          onUpdate: (self) => setProgress(self.progress),
          onRefresh: (self) => setProgress(self.progress),
        },
      });

      triggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, [total]);

  // Sections above (the skill stack, the 3D hero) settle their height after mount,
  // so recompute pin positions when the page height changes.
  useEffect(() => {
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  // Keyboard users: when focus lands on a panel that is off to the side, scroll it into view
  const handleFocus = (event: React.FocusEvent<HTMLOListElement>) => {
    const trigger = triggerRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!trigger || !viewport || !track) return;

    const panel = (event.target as HTMLElement).closest('li');
    if (!panel) return;

    viewport.scrollLeft = 0; // focus can nudge an overflow:hidden box; the transform does the moving
    const first = track.children[0] as HTMLElement;
    const dist = Math.max(1, track.scrollWidth - viewport.clientWidth);
    const progress = Math.min(1, (panel.offsetLeft - first.offsetLeft) / dist);
    window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start) });
  };

  return (
    <>
      <section id="projects" className="border-t border-hairline" aria-labelledby="projects-heading">
        <div
          ref={pinRef}
          className="flex flex-col pt-24 lg:motion-safe:h-screen lg:motion-safe:justify-center lg:motion-safe:py-16"
        >
          <div className="mx-auto mb-12 flex w-full max-w-6xl items-end justify-between gap-8 px-6 sm:px-16 lg:motion-safe:mb-10">
            <SectionTitle
              id="projects-heading"
              title="Projects"
              subtitle="Things I have built and am building, from event tools to booking systems."
              className=""
            />

            {total > 1 && (
              <p className="hidden shrink-0 items-center gap-4 font-mono text-sm tabular-nums text-text-muted lg:motion-safe:flex" aria-hidden="true">
                <span>
                  <span ref={counterRef} className="text-text-primary">01</span> / {pad(total)}
                </span>
                <span className="relative h-px w-24 overflow-hidden bg-hairline-strong">
                  <span
                    ref={barRef}
                    className="absolute inset-0 origin-left bg-text-primary"
                    style={{ transform: 'scaleX(0.02)' }}
                  />
                </span>
              </p>
            )}
          </div>

          <div ref={viewportRef} className="w-full">
            <ol
              ref={trackRef}
              onFocus={handleFocus}
              className="projects-track mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:px-16 lg:motion-safe:mx-0 lg:motion-safe:w-max lg:motion-safe:max-w-none lg:motion-safe:flex-row"
            >
              {projects.map((project, index) => (
                <li key={project.id} className="lg:motion-safe:w-[min(78vw,1080px)] lg:motion-safe:shrink-0">
                  <ProjectPanel project={project} index={index} onOpen={() => setSelectedProject(project)} />
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-24 pt-12 sm:px-16 lg:motion-safe:pt-0">
          <Button href="https://github.com/Iznsraa03" target="_blank" rel="noopener noreferrer" variant="secondary">
            <FaGithub aria-hidden="true" className="h-4 w-4" />
            More on GitHub
          </Button>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={closeModal} />
    </>
  );
}
