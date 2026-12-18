"use client";

import * as React from "react";
import {
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Server,
  ShoppingBag,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/motion/reveal";

const GROUP_ICONS: Record<string, React.ElementType> = {
  languages: Code2,
  frontend: Layers,
  backend: Server,
  databases: Database,
  ecommerce: ShoppingBag,
  automation: Workflow,
  devops: Cloud,
  "vcs-testing": GitBranch,
};

const TAB_FILTERS = [
  { id: "all", label: "All Skills", groupIds: skillGroups.map((g) => g.id) },
  {
    id: "core-stack",
    label: "Frontend & Backend",
    groupIds: ["languages", "frontend", "backend", "databases"],
  },
  {
    id: "commerce-auto",
    label: "Commerce & Automation",
    groupIds: ["ecommerce", "automation"],
  },
  {
    id: "cloud-tools",
    label: "DevOps & Testing",
    groupIds: ["devops", "vcs-testing"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Badge variant="outline" className="mb-3 font-mono">
                02 · Technical Toolkit
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Skills & Technologies
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Production experience spanning full-stack TypeScript, relational
                and NoSQL data stores, e-commerce ecosystems, automation tools,
                and cloud delivery.
              </p>
            </div>
          </div>
        </Reveal>

        <Tabs defaultValue="all" className="w-full">
          <Reveal delay={0.05}>
            <TabsList>
              {TAB_FILTERS.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Reveal>

          {TAB_FILTERS.map((tab) => {
            const visibleGroups = skillGroups.filter((group) =>
              tab.groupIds.includes(group.id)
            );
            return (
              <TabsContent key={tab.id} value={tab.id}>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {visibleGroups.map((group, idx) => {
                    const Icon = GROUP_ICONS[group.id] ?? Code2;
                    return (
                      <Reveal key={group.id} delay={idx * 0.04}>
                        <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                          <CardHeader className="pb-3">
                            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-transform group-hover:scale-105">
                              <Icon className="h-4 w-4" />
                            </div>
                            <CardTitle className="text-base">
                              {group.label}
                            </CardTitle>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                              {group.description}
                            </p>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map((item) => (
                                <Badge
                                  key={item}
                                  variant="secondary"
                                  className="rounded-md px-2.5 py-1 text-xs font-medium"
                                >
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </Reveal>
                    );
                  })}
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
