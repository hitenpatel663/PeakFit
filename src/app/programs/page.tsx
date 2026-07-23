import { PageHero } from "@/components/ui/PageHero";
import { ProgramsSection } from "@/components/sections/Programs";
import { CTASection } from "@/components/sections/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Programs",
  description:
    "Explore PeakFit programs—strength training, weight loss, muscle building, HIIT, functional training, and personal coaching.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Training pathways for every peak"
        description="Structured programming across strength, conditioning, and coaching—scaled to beginners and athletes alike."
      />
      <ProgramsSection />
      <CTASection />
    </>
  );
}
