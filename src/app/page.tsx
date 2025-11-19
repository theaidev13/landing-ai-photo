import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import InteractiveDemoSection from "@/components/InteractiveDemoSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <HeroSection />

        <div id="features">
          <FeaturesSection />
        </div>

        <InteractiveDemoSection />

        <div id="how-it-works">
          <HowItWorksSection />
        </div>

        <div id="gallery">
          <GallerySection />
        </div>

        <div id="testimonials">
          <TestimonialsSection />
        </div>

        <div id="pricing">
          <PricingSection />
        </div>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}

