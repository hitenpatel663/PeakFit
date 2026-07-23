import { Hero } from "@/components/sections/Hero";
import { ProgramsSection, WhyChooseSection } from "@/components/sections/Programs";
import { TrainersSection } from "@/components/sections/Trainers";
import {
  MembershipSection,
  TestimonialsSection,
} from "@/components/sections/Membership";
import {
  BlogSection,
  FAQSection,
  GallerySection,
  TransformationsSection,
} from "@/components/sections/Content";
import { ContactSection, CTASection } from "@/components/sections/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseSection />
      <ProgramsSection limit={6} />
      <TrainersSection limit={4} />
      <MembershipSection />
      <TestimonialsSection limit={4} />
      <TransformationsSection />
      <GallerySection limit={6} />
      <BlogSection limit={3} />
      <FAQSection />
      <ContactSection />
      <CTASection />
    </>
  );
}
