import { AboutSection } from "@/components/sections/AboutSection";
import { AmenitiesStrip } from "@/components/sections/AmenitiesStrip";
import { AttractionsSection } from "@/components/sections/AttractionsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PromotionalBanner } from "@/components/sections/PromotionalBanner";
import { ReviewsCarousel } from "@/components/sections/ReviewsCarousel";
import { RoomsSection } from "@/components/sections/RoomsSection";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";

export default function Home() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="pb-24 md:pb-0">
        <HeroSection />
        <AmenitiesStrip />
        <AboutSection />
        <RoomsSection />
        <AttractionsSection />
        <PromotionalBanner />
        <GallerySection />
        <ReviewsCarousel />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileContactBar />
    </>
  );
}
