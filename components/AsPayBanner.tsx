"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WalletIcon } from "@/components/Icons";
import { CTA_BANNER_FRAMES } from "@/data/figma-assets";

/**
 * Banniere AS Pay / CTA degradee (Figma 1:4433) :
 * Cycle automatique exact sur les 3 variantes exportees de Figma
 * (AFTER_TIMEOUT 1000ms + SMART_ANIMATE 300ms LINEAR => 1300ms par etape).
 */
export function AsPayBanner() {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % CTA_BANNER_FRAMES.length);
    }, 1300);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="as-pay" aria-labelledby="as-pay-heading" className="w-full">
      <div className="shadow-figma-card relative overflow-hidden rounded-[24px] bg-encre p-[24px] text-blanc desktop:rounded-[32px] desktop:p-[40px]">
        {/* Cycle des 3 fonds degrades exacts Figma (SMART_ANIMATE 300ms LINEAR) */}
        {CTA_BANNER_FRAMES.map((src, idx) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="(max-width: 1512px) 100vw, 1316px"
            className={`pointer-events-none object-cover transition-opacity duration-300 ease-linear ${
              idx === frameIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        {/* Voile sombre subtil pour garantir le contraste texte blanc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/75 via-[#111111]/45 to-[#111111]/25"
        />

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
