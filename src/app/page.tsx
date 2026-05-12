import { LandingHeader } from "@/components/LandingHeader";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { TutorialSection } from "@/components/TutorialSection";
import { HowItWorks } from "@/components/HowItWorks";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <LandingHeader />
      <Hero />
      <Features />
      <TutorialSection />
      <HowItWorks />
      <CTASection />
      <Footer />
    </>
  );
}
