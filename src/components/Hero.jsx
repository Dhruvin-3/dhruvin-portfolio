import React from 'react';
import { ArrowRight, Download, Mail, Linkedin, Github, Sparkles, Terminal } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo, projects } from '../data/mockData';
import { getProjectHref } from '../lib/projectUtils';

const Hero = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = `${personalInfo.fullName}_Resume.pdf`;
    link.click();
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${personalInfo.email}`;
  };

  const featuredPreviews = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-20 pb-16 md:pb-24"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-background" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--border) / 0.5) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--border) / 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />
      <div className="noise-overlay pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay" />
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-brand/25 blur-[100px] dark:bg-brand/20" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-brand-2/25 blur-[90px] dark:bg-brand-2/20" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand/15 blur-[80px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Copy */}
          <div className="max-w-xl lg:max-w-none">
            {personalInfo.available && (
              <div
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-sm font-medium text-brand dark:bg-brand/10 opacity-0 animate-fade-up"
                style={{ animationDelay: '0ms', animationFillMode: 'forwards' }}
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden />
                <span>Open to opportunities</span>
              </div>
            )}

            <h1
              className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[3.5rem] opacity-0 animate-fade-up"
              style={{ animationDelay: '80ms', animationFillMode: 'forwards' }}
            >
              Hi, I&apos;m{' '}
              <span className="text-gradient-brand">{personalInfo.fullName.split(' ')[0]}</span>
            </h1>

            <h2
              className="mt-4 font-display text-2xl font-semibold text-muted-foreground sm:text-3xl opacity-0 animate-fade-up"
              style={{ animationDelay: '140ms', animationFillMode: 'forwards' }}
            >
              {personalInfo.title}
            </h2>

            <p
              className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground opacity-0 animate-fade-up"
              style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
            >
              {personalInfo.tagline}
            </p>

            <div
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center opacity-0 animate-fade-up"
              style={{ animationDelay: '260ms', animationFillMode: 'forwards' }}
            >
              <Button
                onClick={handleDownloadResume}
                className="!bg-gradient-brand border-0 px-8 py-6 text-base font-semibold !text-white shadow-brand transition-all duration-300 hover:scale-[1.02] hover:!opacity-95 hover:shadow-brand-lg"
              >
                <Download className="mr-2" size={20} />
                Download Resume
              </Button>
              <Button
                onClick={handleEmailClick}
                variant="outline"
                className="border-2 border-border bg-background/50 px-8 py-6 text-base font-semibold backdrop-blur-sm transition-all duration-300 hover:border-brand hover:text-brand"
              >
                <Mail className="mr-2" size={20} />
                Get in Touch
              </Button>
            </div>

            <div
              className="mt-10 flex items-center gap-6 opacity-0 animate-fade-up"
              style={{ animationDelay: '320ms', animationFillMode: 'forwards' }}
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-brand"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-brand"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Visual cluster */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              className="relative opacity-0 animate-fade-up"
              style={{ animationDelay: '180ms', animationFillMode: 'forwards' }}
            >
              {/* Code snippet */}
              <div className="border-gradient-brand relative overflow-hidden rounded-2xl bg-card/80 p-5 shadow-card backdrop-blur-md dark:bg-card/40 dark:shadow-card-dark">
                <div className="mb-3 flex items-center gap-2 border-b border-border/60 pb-3">
                  <Terminal className="h-4 w-4 text-brand" aria-hidden />
                  <span className="font-mono text-xs font-medium text-muted-foreground">portfolio.ts</span>
                  <span className="ml-auto flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </span>
                </div>
                <pre className="font-mono text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                  <code>
                    <span className="text-brand-2">const</span> dev = {'{'}
                    {'\n'}
                    {'  '}name: <span className="text-emerald-500">&apos;{personalInfo.firstName}&apos;</span>,
                    {'\n'}
                    {'  '}stack: [<span className="text-amber-500/90">&apos;React&apos;</span>,{' '}
                    <span className="text-amber-500/90">&apos;Next.js&apos;</span>,{' '}
                    <span className="text-amber-500/90">&apos;Node&apos;</span>],
                    {'\n'}
                    {'  '}focus: <span className="text-emerald-500">&apos;shipping UI that converts&apos;</span>,
                    {'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>

              {/* Floating mini cards — project previews */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {featuredPreviews.map((project, i) => (
                  <a
                    key={project.id}
                    href={getProjectHref(project)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden rounded-xl border border-border bg-card/90 opacity-0 shadow-card animate-fade-up transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-brand dark:bg-card/50 dark:shadow-card-dark"
                    style={{
                      animationDelay: `${360 + i * 80}ms`,
                      animationFillMode: 'forwards',
                    }}
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={project.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-sm font-bold leading-snug text-foreground">
                          {project.title}
                        </h3>
                        <ArrowRight
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                          aria-hidden
                        />
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.status === 'In Progress' && (
                        <p className="mt-2 text-[10px] font-medium text-brand">In progress</p>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Decorative blob */}
            <div
              className="pointer-events-none absolute -bottom-8 -right-6 -z-10 h-40 w-40 animate-float rounded-full bg-gradient-brand opacity-40 blur-2xl"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
