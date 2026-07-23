"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import {
  blogPosts,
  faqs,
  galleryItems,
  transformations,
} from "@/data/site";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function TransformationsSection() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Transformations"
          title="Before & after"
          description="Dedicated members. Structured coaching. Visible change."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {transformations.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <article className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)]">
                <div className="grid grid-cols-2">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={item.before}
                      alt={`${item.name} before`}
                      fill
                      loading="lazy"
                      sizes="25vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-void/70 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-snow backdrop-blur">
                      Before
                    </span>
                  </div>
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={item.after}
                      alt={`${item.name} after`}
                      fill
                      loading="lazy"
                      sizes="25vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-peak px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-ink">
                      After
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <div>
                    <h3 className="font-semibold text-[var(--foreground)]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-peak">{item.result}</p>
                  </div>
                  <span className="text-xs text-[var(--muted)]">{item.duration}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function GallerySection({ limit }: { limit?: number }) {
  const items = limit ? galleryItems.slice(0, limit) : galleryItems;
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="py-24" id="gallery">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Inside PeakFit"
          description="A look at the floors, the sessions, and the energy that defines the club."
        />
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 0.05} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActive(item.id)}
                className="group relative block w-full overflow-hidden rounded-2xl focus-ring"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="h-auto w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-void/0 transition group-hover:bg-void/35" />
                <span className="absolute bottom-4 left-4 translate-y-2 rounded-full bg-peak px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  {item.category}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        {limit ? (
          <div className="mt-10 text-center">
            <Button href="/gallery" variant="secondary">
              Open Full Gallery
            </Button>
          </div>
        ) : null}

        {active ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              className="focus-ring absolute right-6 top-6 rounded-full border border-white/20 px-4 py-2 text-sm text-snow"
              onClick={() => setActive(null)}
            >
              Close
            </button>
            {items
              .filter((i) => i.id === active)
              .map((item) => (
                <Image
                  key={item.id}
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={900}
                  className="max-h-[85vh] w-auto max-w-5xl rounded-2xl object-contain"
                  onClick={(e) => e.stopPropagation()}
                />
              ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export function BlogSection({ limit = 3 }: { limit?: number }) {
  const items = blogPosts.slice(0, limit);

  return (
    <section className="py-24" id="blog">
      <Container>
        <SectionHeading
          eyebrow="Journal"
          title="Latest fitness articles"
          description="Training insights, recovery science, and mindset—from PeakFit coaches."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((post, index) => (
            <Reveal key={post.id} delay={index * 0.07}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] backdrop-blur-xl transition hover:border-peak/40">
                <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    loading="lazy"
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                    <span className="text-peak">{post.category}</span>
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[var(--foreground)]">
                    <Link href={`/blog/${post.slug}`} className="hover:text-peak">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-peak"
                  >
                    Read article <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/blog" variant="secondary">
            View All Articles
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Answers before you lace up"
            description="Everything you need to know about joining, training, and membership."
            className="mb-0"
          />
          <div className="space-y-3">
            {faqs.map((item, index) => {
              const open = openId === item.id;
              return (
                <Reveal key={item.id} delay={index * 0.04}>
                  <div className="overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)]">
                    <button
                      type="button"
                      className="focus-ring flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      aria-expanded={open}
                      onClick={() => setOpenId(open ? null : item.id)}
                    >
                      <span className="font-medium text-[var(--foreground)]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-peak transition",
                          open && "rotate-180",
                        )}
                      />
                    </button>
                    <div
                      className={cn(
                        "grid transition-all duration-300",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--muted)]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
