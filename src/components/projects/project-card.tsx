"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Eye, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectThumbnail } from "@/components/projects/project-thumbnail";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  onQuickView: (project: Project) => void;
}

export function ProjectCard({ project, onQuickView }: ProjectCardProps) {
  const maxVisibleTags = 4;
  const visibleTech = project.techStack.slice(0, maxVisibleTags);
  const remainingCount = project.techStack.length - visibleTech.length;

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl">
      <div className="relative">
        <ProjectThumbnail project={project} />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge
            variant={project.status === "Completed" ? "success" : "info"}
            className="backdrop-blur-md"
          >
            {project.status}
          </Badge>
        </div>
        {project.year && (
          <div className="absolute right-3 top-3">
            <Badge
              variant="secondary"
              className="bg-background/80 font-mono text-[11px] backdrop-blur-md"
            >
              {project.year}
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2">
          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-primary">
            {project.category}
          </p>
          <h3 className="mt-1 text-lg font-bold text-foreground transition-colors group-hover:text-primary">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          {project.subtitle && (
            <p className="text-xs font-medium text-muted-foreground">
              {project.subtitle}
            </p>
          )}
        </div>

        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="rounded-md px-2 py-0.5 font-mono text-[11px] font-normal"
            >
              {tech}
            </Badge>
          ))}
          {remainingCount > 0 && (
            <Badge
              variant="outline"
              className="rounded-md px-2 py-0.5 font-mono text-[11px]"
            >
              +{remainingCount}
            </Badge>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/70 pt-4">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onQuickView(project)}
              className="h-8 px-3 text-xs"
            >
              <Eye className="h-3.5 w-3.5" />
              Quick View
            </Button>

            <Button
              asChild
              variant="ghost"
              size="sm"
              className="h-8 px-2.5 text-xs"
            >
              <Link href={`/projects/${project.slug}`}>
                Case Study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live site`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
