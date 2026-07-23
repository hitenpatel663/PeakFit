import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TrainersSection } from "@/components/sections/Trainers";
import { CTASection } from "@/components/sections/Contact";
import { trainers } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Trainers",
  description:
    "Meet PeakFit's certified coaches specializing in strength, HIIT, nutrition, and athletic performance.",
  path: "/trainers",
});

export default function TrainersPage() {
  return (
    <>
      <PageHero
        eyebrow="Coaches"
        title="Meet our trainers"
        description="Experienced coaches who combine hard training with intelligent programming and genuine accountability."
      />
      <TrainersSection />
      <section className="pb-24">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {trainers.map((trainer, index) => (
              <Reveal key={`${trainer.id}-bio`} delay={index * 0.05}>
                <div className="glass rounded-2xl p-6">
                  <h3 className="font-display text-2xl font-bold text-[var(--foreground)]">
                    {trainer.name}
                  </h3>
                  <p className="mt-1 text-sm text-peak">{trainer.specialty}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                    {trainer.bio}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
