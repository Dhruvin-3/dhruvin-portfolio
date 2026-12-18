import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectThumbnail } from "@/components/projects/project-thumbnail";
import { getProjectBySlug, getVisibleProjects } from "@/data/projects";
import { profile } from "@/data/profile";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getVisibleProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | ${profile.fullName}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle ?? project.category}`,
      description: project.summary,
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.archived) {
    notFound();
  }

  const visibleProjects = getVisibleProjects();
  const currentIndex = visibleProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    visibleProjects[(currentIndex + 1) % visibleProjects.length];

  return (
    <div className="pt-28 pb-20 sm:pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all projects
        </Link>

        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Badge
            variant={project.status === "Completed" ? "success" : "info"}
          >
            {project.status}
          </Badge>
          <Badge variant="outline" className="font-mono">
            {project.category}
          </Badge>
          {project.year && (
            <Badge variant="secondary" className="font-mono">
              {project.year}
            </Badge>
          )}
          {project.role && (
            <span className="text-xs text-muted-foreground">
              · {project.role}
            </span>
          )}
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>
        {project.subtitle && (
          <p className="mt-3 text-lg text-muted-foreground">
            {project.subtitle}
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button asChild size="lg">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
                Visit Live Demo
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline" size="lg">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            </Button>
          )}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
          <ProjectThumbnail
            project={project}
            variant="detail"
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <div className="space-y-8 md:col-span-2">
            <div>
              <h2 className="text-xl font-bold text-foreground">Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>

            {project.highlights.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Key Contributions & Architecture
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-foreground/90 sm:text-base"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <Card>
              <CardContent className="p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  Technology Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="rounded-md font-mono text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {nextProject && nextProject.slug !== project.slug && (
          <div className="mt-14 border-t border-border pt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Next Project
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-2 flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div>
                <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                  {nextProject.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {nextProject.summary}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
