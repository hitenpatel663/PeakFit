import { PageHero } from "@/components/ui/PageHero";
import { TestimonialsSection } from "@/components/sections/Membership";
import { TransformationsSection } from "@/components/sections/Content";
import { CTASection } from "@/components/sections/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Testimonials",
  description:
    "Read PeakFit success stories from members who transformed their strength, confidence, and lifestyle.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Success stories"
        description="Hear from members who committed to the process and reached new peaks."
      />
      <TestimonialsSection />
      <TransformationsSection />
      <CTASection />
    </>
  );
}
