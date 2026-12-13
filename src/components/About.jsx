import React, { useState } from 'react';
import { Code2, Briefcase, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/mockData';

const About = () => {
  const [imgOk, setImgOk] = useState(true);

  const stats = [
    { icon: Briefcase, label: 'Experience', value: '2+ years' },
    { icon: Code2, label: 'Focus', value: 'Frontend & e‑commerce' },
    { icon: GraduationCap, label: 'Education', value: 'MCA degree' }
  ];

  return (
    <section id="about" className="scroll-mt-20 bg-muted/30 py-24 dark:bg-muted/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-brand opacity-20 blur-2xl" aria-hidden />
              <div className="border-gradient-brand relative aspect-[4/5] overflow-hidden rounded-3xl bg-card shadow-brand dark:bg-card/80">
                {imgOk ? (
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.fullName}
                    className="h-full w-full object-cover"
                    onError={() => setImgOk(false)}
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-brand/20 via-background to-brand-2/20 p-8 text-center">
                    <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-brand">
                      <Code2 className="h-12 w-12" strokeWidth={1.5} aria-hidden />
                    </div>
                    <p className="font-display text-xl font-bold text-foreground">{personalInfo.fullName}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{personalInfo.title}</p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Add your photo at <code className="rounded bg-muted px-1.5 py-0.5">public/images/profile.jpg</code>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-brand">About</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              About me
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {personalInfo.bio}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border bg-card p-5 text-center shadow-card transition-all duration-300 hover:border-brand/30 dark:bg-card/60"
                  >
                    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <div className="font-display text-lg font-bold text-foreground">{stat.value}</div>
                    <div className="mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
