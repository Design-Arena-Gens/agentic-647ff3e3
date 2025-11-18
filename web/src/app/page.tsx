import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { OfferingsSection } from "@/components/sections/OfferingsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { TestimonialSection } from "@/components/sections/TestimonialSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { BackgroundOrbs } from "@/components/layout/BackgroundOrbs";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Header />

      <BackgroundOrbs />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-28 px-4 pb-32 pt-36 sm:px-8 lg:px-10">
        <HeroSection />
        <OfferingsSection />
        <AboutSection />
        <HighlightsSection />
        <TestimonialSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
