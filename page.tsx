import { TopBanner } from "@/components/sections/TopBanner";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoTickerSection } from "@/components/sections/LogoTickerSection";
import { FlowPinnedExperience } from "@/components/sections/FlowPinnedExperience";
import { PersonalizationSection } from "@/components/sections/PersonalizationSection";
import { PrivacySection } from "@/components/sections/PrivacySection";
import { CantoResearchSection } from "@/components/sections/CantoResearchSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BottomCtaSection } from "@/components/sections/BottomCtaSection";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFFEB] text-[#1A1A1A]">
      <TopBanner />
      <Navbar />
      <main>
        <HeroSection />
        <LogoTickerSection />
        <FlowPinnedExperience />
        <PersonalizationSection />
        <PrivacySection />
        <CantoResearchSection />
        <TestimonialsSection />
        <FaqSection />
        <BottomCtaSection />
      </main>
      <Footer />
    </div>
  );
}
