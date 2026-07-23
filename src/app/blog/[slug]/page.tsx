import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTASection } from "@/components/sections/Contact";
import { blogPosts } from "@/data/site";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return buildMetadata({ title: "Article", path: "/blog" });
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <article className="pb-10 pt-32">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-peak"
          >
            <ArrowLeft className="h-4 w-4" /> Back to journal
          </Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-peak">
            {post.category}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-[var(--muted)]">
            <span>{post.author}</span>
            <span>{formatDate(post.date)}</span>
            <span>{post.readTime} read</span>
          </div>
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[1.75rem]">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width:768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
          <div className="prose-peak mt-10 space-y-5 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {post.content.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </article>
      <CTASection />
    </>
  );
}
