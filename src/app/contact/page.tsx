import { PageHero } from "@/components/ui/PageHero";
import { ContactSection } from "@/components/sections/Contact";
import { FAQSection } from "@/components/sections/Content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact PeakFit to book a tour, ask about membership, or start personal coaching.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build your plan"
        description="Tell us where you are and where you want to go—we'll help you take the first step."
      />
      <ContactSection compact />
      <FAQSection />
    </>
  );
}
