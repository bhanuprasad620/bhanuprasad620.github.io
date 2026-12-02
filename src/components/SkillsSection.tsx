import React from 'react';
import { SKILL_GROUPS } from '../data/profile';

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl border-t border-white/[0.06] px-6 py-20 md:py-24"
    >
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
          Technical Skills
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F4F5]">
          Engine, Programming &amp; Production Stack
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-white/[0.08] bg-surface p-6"
          >
            <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
              {group.category}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A1AA]">
              {group.items.map((skill) => (
                <li key={skill} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/80" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
