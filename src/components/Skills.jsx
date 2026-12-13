import React from 'react';
import * as LucideIcons from 'lucide-react';
import { skills } from '../data/mockData';

const Skills = () => {
  const skillCategories = [
    { title: 'Frontend', skills: skills.frontend },
    { title: 'Backend', skills: skills.backend },
    { title: 'Tools', skills: skills.tools },
    { title: 'Platforms', skills: skills.platforms }
  ];

  return (
    <section id="skills" className="scroll-mt-20 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl opacity-0 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">Toolkit</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Skills & technologies
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The stack I use to design, build, and ship web experiences end to end.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="opacity-0 animate-fade-up"
              style={{ animationDelay: `${categoryIndex * 80}ms`, animationFillMode: 'forwards' }}
            >
              <h3 className="mb-5 font-display text-lg font-bold text-foreground">{category.title}</h3>
              <div className="space-y-3">
                {category.skills.map((skill) => {
                  const IconComponent = LucideIcons[skill.icon] || LucideIcons.Code2;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg dark:bg-card/60"
                    >
                      <IconComponent size={22} className="shrink-0 text-brand" />
                      <span className="font-medium text-foreground">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
