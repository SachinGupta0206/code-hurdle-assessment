import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProductOverview } from "@/components/ProductOverview";
import { Features } from "@/components/Features";
import { HurdleTrack } from "@/components/HurdleTrack";
import { WhyChoose } from "@/components/WhyChoose";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductOverview />
      <Features />
      <HurdleTrack />
      <WhyChoose />
      <Testimonials />
      <Faq />
      <CtaSection />
      <Footer />
    </main>
  );
}
