import React from 'react';

type SkillItem = {
  name: string;
  icon: React.ReactNode;
};

type Skill = {
  category: string;
  items: SkillItem[];
};

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div id={`skill-card-${skill.category.toLowerCase()}`} className="flex h-full flex-col">
      <div className="mb-10 flex items-baseline justify-between gap-4">
        <h3 className="text-3xl font-medium tracking-tight text-text-primary sm:text-4xl">
          {skill.category}
        </h3>
        <span className="font-mono text-sm tabular-nums text-text-muted">
          {skill.items.length} tools
        </span>
      </div>

      <ul className="mt-auto flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <li
            key={item.name}
            className="flex h-10 items-center gap-2 rounded-lg border border-hairline bg-surface-raised px-3 text-sm text-text-secondary"
          >
            <span aria-hidden="true" className="text-lg text-text-muted">
              {item.icon}
            </span>
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
