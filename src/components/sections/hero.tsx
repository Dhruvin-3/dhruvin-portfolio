"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/reveal";

const CORE_CAPABILITIES = [
  { label: "Frontend", value: "Next.js · React · TypeScript · Tailwind · shadcn/ui" },
  { label: "Backend", value: "Node.js · NestJS · REST APIs · BullMQ" },
  { label: "Data", value: "PostgreSQL · MySQL · MongoDB · Redis · Prisma" },
  { label: "E-Commerce & Ops", value: "Shopify · BigCommerce · n8n · Make · Docker" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl animate-pulse-slow"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                {profile.availableForWork && (
                  <Badge variant="success" className="gap-1.5 px-3 py-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Available for impactful full-stack roles
                  </Badge>
                )}
                <Badge variant="outline" className="gap-1.5 px-3 py-1 font-mono">
                  <MapPin className="h-3 w-3" />
                  {profile.location}
                </Badge>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-primary via-sky-500 to-cyan-400 bg-clip-text text-transparent">
                  {profile.fullName}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 font-mono text-base font-medium text-primary sm:text-lg">
                {profile.role} · 2.5+ Years Experience
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {profile.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button asChild size="lg" className="shadow-md shadow-primary/20">
                  <Link href="/#projects">
                    Explore Projects
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>

                <Button asChild variant="outline" size="lg">
                  <a href={profile.resumeUrl} download="Dhruvin_Mehta_Resume.pdf">
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </Button>

                <Button asChild variant="ghost" size="lg">
                  <Link href="/#contact">
                    <Mail className="h-4 w-4" />
                    Contact Me
                  </Link>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 flex items-center gap-5 text-sm text-muted-foreground">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  <span className="hidden sm:inline">{profile.email}</span>
                  <span className="sm:hidden">Email</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Engineering Snapshot Card */}
          <Reveal delay={0.18} className="lg:col-span-5">
            <div className="rounded-2xl border border-border/80 bg-card/85 p-6 shadow-xl backdrop-blur-md">
              <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Engineering Profile
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Production Ready
                </span>
              </div>

              <div className="space-y-4">
                {CORE_CAPABILITIES.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-border/60 bg-background/60 p-3.5"
                  >
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {row.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-4 text-center">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
