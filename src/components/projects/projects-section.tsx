"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Search,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectThumbnail } from "@/components/projects/project-thumbnail";
import { Reveal } from "@/components/motion/reveal";
import { PROJECT_CATEGORIES, getVisibleProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import type { Project, ProjectCategory, ProjectStatus } from "@/types/portfolio";
import { cn } from "@/lib/utils";

type StatusFilter = "All" | ProjectStatus;

export function ProjectsSection() {
  const allProjects = React.useMemo(() => getVisibleProjects(), []);
  const [category, setCategory] = React.useState<"All" | ProjectCategory>(
    "All"
  );
  const [status, setStatus] = React.useState<StatusFilter>("All");
  const [query, setQuery] = React.useState("");
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(
    null
  );

  // Only render category chips that are "All" or currently have projects
  const availableCategories = React.useMemo(() => {
    const used = new Set(allProjects.map((p) => p.category));
    return PROJECT_CATEGORIES.filter((cat) => cat === "All" || used.has(cat));
  }, [allProjects]);

  const filteredProjects = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return allProjects.filter((project) => {
      if (category !== "All" && project.category !== category) return false;
      if (status !== "All" && project.status !== status) return false;
      if (!q) return true;
      const searchable = [
        project.title,
        project.subtitle ?? "",
        project.summary,
        project.category,
        ...project.techStack,
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [allProjects, category, status, query]);

  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
    setQuery("");
  };

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Badge variant="outline" className="mb-3 font-mono">
                04 · Selected Work
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                A curated showcase of enterprise ERPs, multi-tenant SaaS
                platforms, AI developer tools, and production e-commerce
                storefronts.
              </p>
            </div>

            <div className="font-mono text-xs text-muted-foreground">
              Showing {filteredProjects.length} of {allProjects.length} projects
            </div>
          </div>
        </Reveal>

        {/* Filter & Search Bar */}
        <Reveal delay={0.05}>
          <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/60 p-4 backdrop-blur-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-1.5">
                {availableCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-xs font-medium transition-all",
                      category === cat
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-secondary/70 text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative flex-1 sm:w-64 sm:flex-initial">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter by tech or name..."
                    aria-label="Filter projects by technology or name"
                    className="h-9 pl-8 pr-8 text-xs"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex rounded-lg border border-border bg-background/70 p-0.5">
                  {(["All", "Completed", "In Progress"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatus(s)}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                        status === s
                          ? "bg-primary/15 text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Project Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={Math.min(idx * 0.04, 0.2)}>
                <ProjectCard
                  project={project}
                  onQuickView={setSelectedProject}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/40 p-12 text-center">
            <p className="text-base font-medium text-foreground">
              No projects match those filters.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing your search term or switching categories.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={resetFilters}
              className="mt-4"
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* GitHub CTA */}
        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card/70 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Explore more repositories & experiments
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Check out open-source utilities, integrations, and side builds on
                GitHub.
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                Visit GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Quick View Modal */}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl">
            <DialogHeader className="shrink-0 border-b border-border/60 px-6 pb-4 pr-12 pt-6">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge
                  variant={
                    selectedProject.status === "Completed" ? "success" : "info"
                  }
                >
                  {selectedProject.status}
                </Badge>
                <Badge variant="outline" className="font-mono">
                  {selectedProject.category}
                </Badge>
                {selectedProject.year && (
                  <Badge variant="secondary" className="font-mono">
                    {selectedProject.year}
                  </Badge>
                )}
              </div>
              <DialogTitle>{selectedProject.title}</DialogTitle>
              {selectedProject.subtitle && (
                <DialogDescription>
                  {selectedProject.subtitle}
                </DialogDescription>
              )}
            </DialogHeader>

            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
              <div className="space-y-5">
                <div className="overflow-hidden rounded-xl border border-border bg-zinc-950">
                  <ProjectThumbnail
                    project={selectedProject}
                    variant="detail"
                    className="border-b-0"
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedProject.description}
                </p>

                {selectedProject.highlights.length > 0 && (
                  <div>
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-foreground/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="rounded-md font-mono text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border bg-card px-6 py-4">
              <div className="flex flex-wrap gap-2">
                {selectedProject.liveUrl && (
                  <Button asChild size="sm">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                )}
                {selectedProject.githubUrl && (
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      View Source
                    </a>
                  </Button>
                )}
              </div>

              <Button asChild variant="ghost" size="sm">
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  onClick={() => setSelectedProject(null)}
                >
                  Open Full Page
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
