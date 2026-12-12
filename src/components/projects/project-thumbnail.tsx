import * as React from "react";
import Image from "next/image";
import { Layers } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectThumbnailProps {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function ProjectThumbnail({
  project,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
}: ProjectThumbnailProps) {
  if (!project.image) {
    return (
      <div
        className={cn(
          "relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-primary/15 via-background to-sky-500/15 p-6 text-center",
          className
        )}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
          <Layers className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold text-foreground">{project.title}</p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">
          {project.category}
        </p>
      </div>
    );
  }

  const isSvg = project.image.toLowerCase().endsWith(".svg");

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-muted",
        className
      )}
    >
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={isSvg}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}
