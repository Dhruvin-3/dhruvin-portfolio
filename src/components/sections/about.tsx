"use client";

import * as React from "react";
import {
  Award,
  BookOpen,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  Linkedin,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { certifications, education } from "@/data/experience";
import { Reveal } from "@/components/motion/reveal";

export function About() {
  return (
    <section
      id="about"
      className="border-t border-border/60 bg-muted/30 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <Badge variant="outline" className="mb-3 font-mono">
              01 · About & Background
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Full Stack Engineering with Product & Commerce Depth
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal>
              <Card className="bg-card/90">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2.5 text-lg">
                    <Layers className="h-5 w-5 text-primary" />
                    Professional Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {profile.summary}
                  </p>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    <div className="rounded-xl border border-border/70 bg-background/60 p-4">
                      <p className="font-mono text-xs text-muted-foreground">
                        ERP & SaaS
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground">
                        Multi-Tenant & Workflows
                      </p>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-background/60 p-4">
                      <p className="font-mono text-xs text-muted-foreground">
                        E-Commerce
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground">
                        Shopify & BigCommerce
                      </p>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-background/60 p-4">
                      <p className="font-mono text-xs text-muted-foreground">
                        Automation
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground">
                        n8n, Make & Zapier
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="grid gap-6 sm:grid-cols-2">
                <Card className="h-full bg-card/90">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Sparkles className="h-4 w-4 text-primary" />
                      What I Deliver
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2.5 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <p>
                        <span className="font-medium text-foreground">
                          Frontend:
                        </span>{" "}
                        Reusable React, Next.js &amp; shadcn/ui systems
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <p>
                        <span className="font-medium text-foreground">
                          Backend &amp; Data:
                        </span>{" "}
                        NestJS REST APIs with PostgreSQL, MongoDB &amp; Redis
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <p>
                        <span className="font-medium text-foreground">
                          Automation:
                        </span>{" "}
                        n8n, Make &amp; Zapier workflow integrations
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="h-full bg-card/90">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Compass className="h-4 w-4 text-primary" />
                      Outside of Code
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-3 text-sm text-muted-foreground">
                      Things I enjoy when stepping away from the keyboard:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {profile.hobbies.map((hobby) => (
                        <Badge
                          key={hobby}
                          variant="secondary"
                          className="px-3 py-1"
                        >
                          {hobby}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </Reveal>
          </div>

          {/* Education & Certifications Column */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.08}>
              <Card className="bg-card/90">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center gap-2.5 text-lg">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3.5">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-border/70 bg-background/60 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-foreground">
                          {edu.degree}
                        </h3>
                        <Badge variant="info" className="shrink-0 font-mono">
                          {edu.score}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {edu.institution}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground/80">
                        {edu.period}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>

            <Reveal delay={0.14}>
              <Card className="bg-card/90">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="flex items-center gap-2.5 text-lg">
                      <Award className="h-5 w-5 text-primary" />
                      Certifications
                    </CardTitle>
                    <a
                      href={profile.linkedinCertifications}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-border/70 bg-background/60 p-3.5"
                    >
                      <div className="flex items-start gap-3">
                        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {cert.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {cert.year
                              ? `${cert.issuer} · ${cert.year}`
                              : cert.issuer}
                          </p>
                        </div>
                      </div>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${cert.title} credential`}
                          className="shrink-0 text-muted-foreground transition-colors hover:text-primary"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card/70 p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Explore verified certifications & credentials
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                View all licenses, hackathon recognitions, and course
                certifications directly on LinkedIn.
              </p>
            </div>
            <Button asChild variant="outline" size="lg">
              <a
                href={profile.linkedinCertifications}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-4 w-4" />
                View Certifications on LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
