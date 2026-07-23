"use client";

import Image from "next/image";
import { Camera, Share2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { trainers } from "@/data/site";

export function TrainersSection({ limit }: { limit?: number }) {
  const items = limit ? trainers.slice(0, limit) : trainers;

  return (
    <section className="py-24" id="trainers">
      <Container>
        <SectionHeading
          eyebrow="Trainers"
          title="Meet the coaches"
          description="Elite coaches with real credentials—and the drive to push you past your plateau."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((trainer, index) => (
            <Reveal key={trainer.id} delay={index * 0.07}>
              <article className="group overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] backdrop-blur-xl">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    loading="lazy"
                    sizes="(max-width:768px) 100vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-peak">
                      {trainer.role}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-snow">
                      {trainer.name}
                    </h3>
                    <p className="mt-1 text-sm text-fog">{trainer.specialty}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="text-xs text-[var(--muted)]">
                    {trainer.experience} exp.
                  </span>
                  <div className="flex gap-2">
                    {trainer.socials.instagram ? (
                      <a
                        href={trainer.socials.instagram}
                        className="focus-ring text-[var(--muted)] transition hover:text-peak"
                        aria-label={`${trainer.name} Instagram`}
                      >
                        <Camera className="h-4 w-4" />
                      </a>
                    ) : null}
                    {trainer.socials.twitter ? (
                      <a
                        href={trainer.socials.twitter}
                        className="focus-ring text-[var(--muted)] transition hover:text-peak"
                        aria-label={`${trainer.name} X`}
                      >
                        <Share2 className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {limit ? (
          <div className="mt-10 text-center">
            <Button href="/trainers" variant="secondary">
              Meet All Trainers
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
