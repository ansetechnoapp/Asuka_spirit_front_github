"use client";

import React from "react";
import Link from "next/link";
import { WalletIcon } from "@/components/Icons";

/**
 * Bandeau AS Pay exact Figma (Boutique 72:15381, T · Boutique 85:8328, M · Boutique 85:8189) :
 * Fond uni #222222 (bg-encre), badge AS Pay en desktop, bouton blanc à droite avec icône à gauche.
 */
export function AsPayBanner() {
  return (
    <section id="as-pay" aria-labelledby="as-pay-heading" className="w-full">
      <div className="relative overflow-hidden rounded-[24px] bg-encre p-[24px] text-blanc desktop:rounded-[32px] desktop:p-[40px]">
        <div className="relative z-10 flex flex-col items-start justify-between gap-[10px] desktop:flex-row desktop:items-center desktop:gap-[32px]">
          <div className="flex max-w-[700px] flex-col gap-[10px]">
            <span className="hidden h-[26px] w-fit items-center rounded-full bg-blanc/[0.18] px-[14px] py-[6px] text-[12px] font-semibold leading-[14.4px] text-blanc backdrop-blur-sm desktop:inline-flex">
              AS Pay
            </span>
            <h2
              id="as-pay-heading"
              className="text-[24px] font-normal leading-[31.2px] text-blanc desktop:text-[32px] desktop:font-light desktop:leading-[35.2px]"
            >
              Repartez aujourd&apos;hui, payez à votre rythme
            </h2>
            <p className="text-[14px] font-normal leading-[21px] text-blanc desktop:hidden">
              3, 6 ou 12 mois avec AS Pay.
            </p>
            <p className="hidden max-w-[640px] text-[20px] font-light leading-[30px] text-blanc desktop:block">
              3, 6 ou 12 mois avec notre banque partenaire. Réponse en quelques
              minutes.
            </p>
          </div>

          <Link
            href="/as-pay"
            className="inline-flex h-[44px] shrink-0 items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] py-[13px] text-[14px] font-semibold leading-[14px] text-encre transition-colors duration-150 ease-out hover:bg-surface"
          >
            <WalletIcon size={16} />
            <span>Simuler mon paiement</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
