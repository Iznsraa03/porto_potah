import PixelCard from '@/components/atoms/PixelCard/PixelCard';
import { projectsUsing, type SkillGroup } from '@/data';

type SkillGroupCardProps = {
  group: SkillGroup;
  /** Two columns for wide cards, one for the tall card. */
  columns?: 1 | 2;
  introDelay?: number;
  className?: string;
};

export function SkillGroupCard({ group, columns = 1, introDelay = 0, className = '' }: SkillGroupCardProps) {
  const headingId = `skill-group-${group.category.toLowerCase()}`;

  return (
    <section aria-labelledby={headingId} className={className}>
      <PixelCard
        colors={['#3f3f46', '#52525b', '#3b82f6']}
        glowColor="#2563eb"
        gap={6}
        pixelSize={2}
        speed={25}
        spotlight={0.4}
        glow={0.25}
        opacity={0.7}
        fade={0.85}
        origin="pointer"
        clickPulse={false}
        introDelay={introDelay}
        noFocus
        radius={16}
      >
        <div className="flex h-full flex-col p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id={headingId} className="text-2xl font-medium tracking-tight text-text-primary">
              {group.category}
            </h3>
            <span className="font-mono text-sm tabular-nums text-text-muted">{group.items.length} tools</span>
          </div>
          <p className="mt-2 text-sm text-text-secondary">{group.summary}</p>

          <ul className={`mt-6 grid gap-x-8 gap-y-4 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
            {group.items.map((item) => {
              const usedIn = projectsUsing(item);
              return (
                <li key={item.name} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface-raised text-lg text-text-secondary"
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text-primary">{item.name}</p>
                    <p className="text-sm text-text-muted">{item.role}</p>
                    {usedIn.length > 0 && (
                      <p className="mt-1 font-mono text-xs text-text-secondary">Used in {usedIn.join(', ')}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </PixelCard>
    </section>
  );
}
