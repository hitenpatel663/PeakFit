"use client";

import { Check, Star } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { membershipPlans, testimonials } from "@/data/site";
import { cn } from "@/lib/utils";

export function MembershipSection() {
  return (
    <section className="py-24" id="membership">
      <Container>
        <SectionHeading
          eyebrow="Membership"
          title="Choose your level"
          description="Transparent plans. Serious coaching. Upgrade when you're ready to go further."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {membershipPlans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.08}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-7 transition duration-500",
                  plan.featured
                    ? "border-peak bg-peak/10 shadow-[0_0_60px_rgba(132,255,61,0.12)]"
                    : "border-[var(--card-border)] bg-[var(--card)] backdrop-blur-xl hover:border-peak/30",
                )}
              >
                {plan.featured ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-peak px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink">
                    Featured
                  </span>
                ) : null}
                <h3 className="font-display text-3xl font-bold text-[var(--foreground)]">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{plan.description}</p>
                <p className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold text-[var(--foreground)]">
                    ${plan.price}
                  </span>
                  <span className="mb-2 text-sm text-[var(--muted)]">
                    /{plan.period}
                  </span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[var(--muted)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-peak" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  href="/contact"
                  variant={plan.featured ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  {plan.cta}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function TestimonialsSection({ limit }: { limit?: number }) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;

  return (
    <section className="py-24" id="testimonials">
      <Container>
        <SectionHeading
          eyebrow="Success Stories"
          title="Results that speak"
          description="Real members. Real progress. Proof that PeakFit coaching delivers."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <blockquote className="glass h-full rounded-2xl p-7">
                <div className="flex gap-1 text-peak" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-peak" aria-hidden />
                  ))}
                </div>
                <p className="mt-5 text-lg leading-relaxed text-[var(--foreground)]">
                  “{item.quote}”
                </p>
                <footer className="mt-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Image
                      src={item.image}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <cite className="not-italic font-semibold text-[var(--foreground)]">
                        {item.name}
                      </cite>
                      <p className="text-sm text-[var(--muted)]">{item.role}</p>
                    </div>
                  </div>
                  {item.result ? (
                    <span className="rounded-full border border-peak/30 bg-peak/10 px-3 py-1 text-xs font-medium text-peak">
                      {item.result}
                    </span>
                  ) : null}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
        {limit ? (
          <div className="mt-10 text-center">
            <Button href="/testimonials" variant="secondary">
              Read More Stories
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
