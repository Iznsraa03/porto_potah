import type { ReactNode } from 'react';
import { ScrollVelocity } from '@/components/atoms/ScrollVelocity/ScrollVelocity';

type SectionTitleProps = {
  id: string;
  title: string;
  subtitle?: string;
  /** Extra content aligned to the right of the subtitle, like a counter. */
  aside?: ReactNode;
  className?: string;
};

/**
 * Section heading as a full-bleed marquee that drifts and reacts to scroll speed.
 * The real <h2> stays in the document for screen readers and search engines;
 * the moving copy is decorative and hidden from assistive tech.
 */
export function SectionTitle({ id, title, subtitle, aside, className = 'mb-12' }: SectionTitleProps) {
  return (
    <div className={className}>
      <h2 id={id} className="sr-only">
        {title}
      </h2>

      <div aria-hidden="true" className="text-text-primary">
        <ScrollVelocity
          texts={[title]}
          velocity={40}
          numCopies={8}
          skewWithVelocity={6}
          velocityMapping={{ input: [0, 1000], output: [0, 3] }}
          separator={<span className="text-text-muted">/</span>}
          gap={24}
          fadeEdges
          fontSize="clamp(48px, 7vw, 96px)"
          fontWeight={500}
        />
      </div>

      {(subtitle || aside) && (
        <div className="mx-auto mt-6 flex w-full max-w-6xl items-end justify-between gap-8 px-6 sm:px-16">
          {subtitle && <p className="max-w-xl text-base text-text-secondary">{subtitle}</p>}
          {aside}
        </div>
      )}
    </div>
  );
}
