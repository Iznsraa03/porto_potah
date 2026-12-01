import { SectionTitle } from '@/components/atoms/SectionTitle/SectionTitle';
import { SkillGroupCard } from '@/components/molecules/SkillGroupCard/SkillGroupCard';
import LogoLoop from '@/components/atoms/LogoLoop/LogoLoop';
import { skills } from '@/data';

/*
 * Desktop layout, sized so the three cards come out the same height:
 *   [ Frontend, 2 cols x 4 rows ][ Backend ]
 *   [ Mobile,   2 cols x 2 rows ][ 6 rows  ]
 * Tablet and phone: one column in reading order.
 */
const placement: Record<string, { className: string; columns: 1 | 2 }> = {
  Frontend: { className: 'lg:col-span-2 lg:row-start-1', columns: 2 },
  Backend: { className: 'lg:col-start-3 lg:row-span-2 lg:row-start-1', columns: 1 },
  Mobile: { className: 'lg:col-span-2 lg:row-start-2', columns: 2 },
};

const toolLogos = skills.flatMap((group) =>
  group.items.map((item) => ({
    node: item.icon,
    title: item.name,
    href: item.href,
    hoverColor: item.brand,
  }))
);

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-hairline pb-24" aria-labelledby="skills-heading">
      <SectionTitle
        id="skills-heading"
        title="Skills"
        subtitle="The languages, frameworks and services I use across web, backend and mobile, and where they show up in my projects."
        className="mb-12 pt-24"
      />

      <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:px-16 lg:grid-cols-3">
        {skills.map((group, index) => {
          const place = placement[group.category] ?? { className: '', columns: 1 as const };
          return (
            <SkillGroupCard
              key={group.category}
              group={group}
              columns={place.columns}
              introDelay={index * 120}
              className={place.className}
            />
          );
        })}
      </div>

      <div className="mt-16 text-text-muted">
        <LogoLoop
          logos={toolLogos}
          speed={40}
          hoverSpeed={0}
          logoHeight={32}
          gap={56}
          muted={0.5}
          labels="hover"
          fadeOut
          fadeOutWidth={0.15}
          ariaLabel="Tools I use, with links to their official sites"
        />
      </div>
    </section>
  );
}
