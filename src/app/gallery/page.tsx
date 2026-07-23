import { PageHero } from "@/components/ui/PageHero";
import { GallerySection } from "@/components/sections/Content";
import { CTASection } from "@/components/sections/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gallery",
  description:
    "Explore the PeakFit facility, training sessions, and community moments in our photo gallery.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="The PeakFit experience"
        description="Facility, training, and culture—captured from the floor."
      />
      <GallerySection />
      <CTASection />
    </>
  );
}
