import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/Contact";
import { blogPosts } from "@/data/site";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog",
  description:
    "PeakFit fitness journal—training science, nutrition, recovery, and mindset from our coaching team.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Latest fitness articles"
        description="Practical insights from PeakFit coaches to help you train smarter and recover better."
      />
      <section className="py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post, index) => (
              <Reveal key={post.id} delay={index * 0.06}>
                <article className="group overflow-hidden rounded-2xl border border-[var(--card-border)] bg-[var(--card)] backdrop-blur-xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      loading="lazy"
                      sizes="(max-width:768px) 100vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                      <span className="text-peak">{post.category}</span>
                      <span>{formatDate(post.date)}</span>
                      <span>{post.readTime} read</span>
                    </div>
                    <h2 className="mt-3 font-display text-3xl font-bold text-[var(--foreground)]">
                      <Link href={`/blog/${post.slug}`} className="hover:text-peak">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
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
        </Container>
      </section>
      <CTASection />
    </>
  );
}
