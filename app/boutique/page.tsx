import React from "react";
import { Header } from "@/components/Header";
import { BoutiqueCatalog } from "@/components/BoutiqueCatalog";
import { AsPayBanner } from "@/components/AsPayBanner";
import { Footer } from "@/components/Footer";

export default function BoutiquePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />

      <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[24px] px-[20px] pb-[48px] pt-[24px] md:px-[40px] desktop:gap-[48px] desktop:px-[40px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
        {/* Hero */}
        <section
          aria-labelledby="boutique-hero-title"
          className="flex flex-col items-start gap-[14px]"
        >
          <span className="inline-flex h-[24px] items-center rounded-full bg-surface px-[12px] py-[5px] text-[12px] font-semibold leading-[14.4px] text-encre-70 desktop:h-[26px] desktop:px-[14px] desktop:py-[6px] desktop:text-encre">
            Boutique
          </span>

          <h1
            id="boutique-hero-title"
            className="max-w-[900px] text-[32px] font-light leading-[35.2px] text-encre md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]"
          >
            Toute la gamme, sans migraine
          </h1>

          {/* Description Hero : Desktop uniquement */}
          <p className="hidden max-w-[700px] text-[20px] font-light leading-[30px] text-encre-70 desktop:block">
            Ordinateurs, lunettes, montres et moniteurs pensés pour durer.
            Livrés en 48 h à Cotonou, payables en plusieurs fois.
          </p>
        </section>

        {/* Filtres, tri et grille de 7 produits */}
        <BoutiqueCatalog />

        {/* Bandeau AS Pay */}
        <AsPayBanner />
      </main>

      <Footer />
    </div>
  );
}
