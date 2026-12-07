import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { BrandSection } from "@/components/sections/BrandSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { WarrantyNoticeSection } from "@/components/sections/WarrantyNoticeSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-fond">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TechnologySection />
        <ProductsSection />
        <BrandSection />
        <FAQSection />
        <FinalCTASection />
        <WarrantyNoticeSection />
      </main>
      <Footer />
    </div>
  );
}
