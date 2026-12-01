import { SectionTitle } from '@/components/atoms/SectionTitle/SectionTitle';
import { SkillCard } from '@/components/molecules/SkillCard/SkillCard';
import { ScrollStackClient, ScrollStackItem } from '@/components/ClientComponents';
import { skills } from '@/data';

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-hairline" aria-labelledby="skills-heading">
      <div className="mx-auto max-w-6xl px-6 pt-24 sm:px-16">
        <SectionTitle
          id="skills-heading"
          title="Skills"
          subtitle="The languages, frameworks and services I use across web, backend and mobile."
        />
      </div>

      <ScrollStackClient
        itemDistance={80}
        itemStackDistance={32}
        baseScale={0.85}
        className="w-full mx-auto max-w-6xl"
        useWindowScroll={true}
      >
        {skills.map((skill) => (
          <ScrollStackItem key={skill.category}>
            <SkillCard skill={skill} />
          </ScrollStackItem>
        ))}
      </ScrollStackClient>
    </section>
  );
}
