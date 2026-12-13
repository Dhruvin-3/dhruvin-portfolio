import React from 'react';
import { Building2 } from 'lucide-react';
import { experience } from '../data/mockData';

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-20 bg-background py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl opacity-0 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">Career</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Experience
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Roles where I shipped production frontend and e-commerce experiences.
          </p>
        </div>

        <div className="space-y-6">
          {experience.map((exp, index) => (
            <article
              key={exp.id}
              className="overflow-hidden rounded-2xl border border-border bg-card opacity-0 shadow-card transition-shadow duration-300 animate-fade-up hover:shadow-lg dark:bg-card/60 dark:shadow-card-dark"
              style={{
                animationDelay: `${index * 90}ms`,
                animationFillMode: 'forwards',
              }}
            >
              <div className="flex flex-col gap-6 p-6 sm:flex-row sm:gap-8 sm:p-8">
                {/* Logo */}
                <div className="flex shrink-0 justify-center sm:justify-start">
                  {exp.logoUrl ? (
                    <img
                      src={exp.logoUrl}
                      alt=""
                      className="h-16 w-16 rounded-xl border border-border bg-background object-contain p-2"
                    />
                  ) : (
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-brand font-display text-lg font-bold text-white shadow-brand ring-2 ring-brand/20"
                      aria-hidden
                    >
                      {exp.companyInitials || exp.company.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">{exp.role}</h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                          <Building2 className="h-4 w-4 text-brand" aria-hidden />
                          {exp.company}
                        </span>
                        <span className="hidden sm:inline" aria-hidden>
                          ·
                        </span>
                        <span className="text-sm">{exp.period}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{exp.location}</p>
                    </div>
                    {exp.current && (
                      <span className="w-fit rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{exp.description}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                    {exp.achievements.map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-sm leading-relaxed text-foreground">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
