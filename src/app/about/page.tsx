import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { WhyChooseSection } from "@/components/sections/Programs";
import { CTASection } from "@/components/sections/Contact";
import { SITE } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Discover the PeakFit story—premium fitness culture, elite coaching, and a facility built for lasting progress.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About PeakFit"
        title="A performance club for every ambition"
        description={`${SITE.tagline} For twelve years we've helped beginners, professionals, and athletes train harder and live stronger.`}
      />
      <section className="py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                <Image
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80"
                  alt="PeakFit training floor"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-peak">
                Our Story
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
                Built for people who take training seriously
              </h2>
              <div className="mt-6 space-y-4 text-[var(--muted)] leading-relaxed">
                <p>
                  PeakFit started with a simple belief: the gym should feel as considered as the
                  work you put into your body. We designed a dark, focused environment with neon
                  energy—premium equipment, quiet recovery spaces, and coaches who program with
                  purpose.
                </p>
                <p>
                  Today, thousands of members train across strength, conditioning, and personal
                  coaching pathways. Whether you&apos;re stepping onto the floor for the first
                  time or chasing a personal record, PeakFit is built to meet you at your level
                  and raise it.
                </p>
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-6">
                {[
                  { label: "Founded", value: "2014" },
                  { label: "Locations", value: "1 Flagship" },
                  { label: "Programs", value: "6+" },
                  { label: "Focus", value: "Results" },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-display text-3xl font-bold text-[var(--foreground)]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>
      <WhyChooseSection />
      <CTASection />
    </>
  );
}
