"use client";

import {
  Activity,
  Award,
  Building2,
  Dumbbell,
  Flame,
  Target,
  UserRound,
  Users,
  Zap,
  BicepsFlexed,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { programs, whyChoose } from "@/data/site";

const iconMap: Record<string, LucideIcon> = {
  Dumbbell,
  Flame,
  BicepsFlexed,
  Zap,
  Activity,
  UserRound,
  Award,
  Building2,
  Target,
  Users,
};

export function ProgramsSection({ limit }: { limit?: number }) {
  const items = limit ? programs.slice(0, limit) : programs;

  return (
    <section className="relative py-24" id="programs">
      <Container>
        <SectionHeading
          eyebrow="Programs"
          title="Train with purpose"
          description="From strength floors to HIIT studios—programs engineered for real progress at every level."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((program, index) => {
            const Icon = iconMap[program.icon] ?? Dumbbell;
            return (
              <Reveal key={program.id} delay={index * 0.06}>
                <article className="group overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-peak/40">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={program.image}
                      alt={program.title}
                      fill
                      loading="lazy"
                      sizes="(max-width:768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void/80 to-transparent" />
                    <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-peak text-ink">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold text-[var(--foreground)]">
                        {program.title}
                      </h3>
                      <ArrowUpRight className="h-5 w-5 text-peak opacity-0 transition group-hover:opacity-100" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {program.description}
                    </p>
                    <div className="mt-5 flex gap-4 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      <span>{program.duration}</span>
                      <span className="text-peak">{program.level}</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        {limit ? (
          <div className="mt-10 text-center">
            <Button href="/programs" variant="secondary">
              View All Programs
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section className="relative py-24">
      <div className="mesh-bg pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Why PeakFit"
          title="Built for people who refuse average"
          description="A performance club experience—coaching, culture, and facility designed to keep you climbing."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Award;
            return (
              <Reveal key={item.id} delay={index * 0.08}>
                <GlassCard className="h-full">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-peak/15 text-peak">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-10 text-center">
          <Link
            href="/about"
            className="text-sm font-medium text-peak underline-offset-4 hover:underline"
          >
            Learn more about PeakFit
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
