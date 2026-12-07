import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { BrandSection } from "@/components/sections/BrandSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function Home() {
  return (
    <CartProvider>
      <Header />
      <main>
        <HeroSection />
        <TechnologySection />
        <ProductsSection />
        <BrandSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </CartProvider>
  );
}
