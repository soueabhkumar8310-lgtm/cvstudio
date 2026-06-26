import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TemplatesSection from "@/components/TemplatesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FeaturesSection from "@/components/FeaturesSection";
import CtaSection from "@/components/CtaSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TemplatesSection />
        <HowItWorksSection />
        <FeaturesSection />
        <CtaSection />
        <TestimonialsSection />
        <FaqSection />
        <BlogSection />
      </main>
      <Footer />
    </>
  );
}
