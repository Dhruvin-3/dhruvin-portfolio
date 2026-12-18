"use client";

import * as React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { experiences } from "@/data/experience";
import { Reveal } from "@/components/motion/reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-border/60 bg-muted/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <Badge variant="outline" className="mb-3 font-mono">
              03 · Career Timeline
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Work Experience
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              2.5+ years delivering enterprise ERP platforms, third-party
              workflow automations, and custom e-commerce storefronts.
            </p>
          </div>
        </Reveal>

        <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-border md:before:left-6">
          {experiences.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.08}>
              <div className="relative pl-11 md:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-7 flex h-3.5 w-3.5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-background bg-primary ring-4 ring-primary/15 md:left-6"
                />

                <Card className="transition-all duration-300 hover:border-primary/40 hover:shadow-lg">
                  <CardContent className="p-6 sm:p-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-foreground sm:text-2xl">
                          {exp.role}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-sm font-semibold text-primary">
                          <Briefcase className="h-4 w-4" />
                          <span>{exp.company}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {exp.current && (
                          <Badge variant="success" className="gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Current Role
                          </Badge>
                        )}
                        <Badge variant="outline" className="gap-1.5 font-mono">
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </Badge>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{exp.location}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                      {exp.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="rounded-md px-2.5 py-0.5 font-mono text-[11px]"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
