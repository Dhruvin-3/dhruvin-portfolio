import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/mockData';
import { getProjectHref } from '../lib/projectUtils';

const Projects = () => {
  return (
    <section id="projects" className="relative scroll-mt-20 bg-muted/30 py-24 dark:bg-muted/10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl opacity-0 animate-fade-up" style={{ animationFillMode: 'forwards' }}>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">Selected work</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Projects
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Production builds across React, Next.js, Shopify, and BigCommerce — click a card to open the live site or case study.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const href = getProjectHref(project);
            return (
              <a
                key={project.id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card opacity-0 shadow-card transition-all duration-300 animate-fade-up hover:-translate-y-1 hover:border-brand/35 hover:shadow-brand dark:bg-card/80 dark:shadow-card-dark"
                style={{
                  animationDelay: `${Math.min(index * 70, 400)}ms`,
                  animationFillMode: 'forwards',
                }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur transition-transform duration-300 group-hover:scale-110 group-hover:text-brand">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold leading-snug text-foreground">
                      {project.title}
                    </h3>
                    {project.status === 'In Progress' && (
                      <span className="shrink-0 rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-semibold text-brand">
                        In progress
                      </span>
                    )}
                  </div>

                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center opacity-0 animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
          <a
            href="https://github.com/Dhruvin-3"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:border-brand hover:text-brand"
          >
            <Github className="h-4 w-4" />
            More on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
