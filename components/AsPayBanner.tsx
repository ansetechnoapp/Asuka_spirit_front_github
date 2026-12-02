"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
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
    <section
      id="as-pay"
      aria-labelledby="as-pay-heading"
      className="mx-auto w-full max-w-[1512px] px-[20px] py-[40px] md:px-[40px] desktop:py-[64px] xl:px-[98px]"
    >
      <div className="shadow-figma-card relative overflow-hidden rounded-[24px] bg-encre px-[24px] py-[36px] text-blanc md:px-[40px] md:py-[48px] desktop:rounded-[32px] desktop:px-[64px] desktop:py-[64px]">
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

        <div className="relative z-10 flex flex-col items-start justify-between gap-[24px] desktop:flex-row desktop:items-end">
          <div className="flex max-w-[660px] flex-col gap-[16px]">
            <span className="hidden w-fit items-center rounded-full bg-blanc/15 px-[14px] py-[5px] text-[12px] font-semibold tracking-normal text-blanc backdrop-blur-sm desktop:inline-flex">
              AS Pay · Paiement échelonné
            </span>
            <h2
              id="as-pay-heading"
              className="text-[28px] font-light leading-[34px] text-blanc md:text-[36px] md:leading-[42px] desktop:text-[48px] desktop:leading-[54px]"
            >
              Équipez-vous aujourd&apos;hui, payez à votre rythme.
            </h2>
            <p className="text-[14px] font-normal leading-[21px] text-blanc/85 desktop:text-[16px] desktop:leading-[24px]">
              Étalez votre achat en 3, 6 ou 12 mensualités sans mauvaise
              surprise. Simulation instantanée avant validation.
            </p>
          </div>

          <Link
            href="/as-pay"
            className="inline-flex h-[48px] shrink-0 items-center justify-center gap-[10px] rounded-[12px] bg-blanc px-[22px] text-[15px] font-semibold text-encre transition-all duration-150 ease-out hover:bg-surface desktop:h-[52px] desktop:px-[28px] desktop:text-[16px]"
          >
            <span>Simuler mon paiement</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
