import { PageHero } from "@/components/ui/PageHero";
import { MembershipSection } from "@/components/sections/Membership";
import { FAQSection } from "@/components/sections/Content";
import { CTASection } from "@/components/sections/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Membership",
  description:
    "Compare PeakFit membership plans—Basic, Pro, and Elite—and choose the level that matches your goals.",
  path: "/membership",
});

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="Invest in your strongest self"
        description="Clear pricing. Premium access. Coaching options that scale with your ambition."
      />
      <MembershipSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
