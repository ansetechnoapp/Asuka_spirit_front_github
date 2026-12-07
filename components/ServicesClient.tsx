"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatXof } from "@/data/boutique";
import { FIGMA_GRADIENTS, VITRINE_PHOTOS } from "@/data/figma-assets";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ShieldCheckIcon,
  ToolsIcon,
  WalletIcon,
} from "@/components/Icons";

const DURATIONS = [3, 6, 12] as const;

export function ServicesClient() {
  const [amount, setAmount] = useState(500000);
  const [months, setMonths] = useState<(typeof DURATIONS)[number]>(6);

  // Arrondi à la centaine supérieure pour rester fidèle à la maquette (500.000 / 6 => 83.400 XOF)
  const monthly = Math.ceil(amount / months / 100) * 100;
  const progressPct = Math.min(
    100,
    Math.max(0, ((amount - 50000) / (1000000 - 50000)) * 100)
  );

  return (
    <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[40px] px-[20px] pb-[48px] pt-[24px] md:gap-[56px] md:px-[40px] md:pb-[64px] desktop:gap-[96px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
      {/* Hero — Desktop (72:15475, 560px) & Mobile M · Services (72:17734, 460px) */}
      <section className="relative flex h-[460px] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-encre p-[20px] text-blanc md:h-auto md:min-h-[460px] md:p-[40px] desktop:min-h-[560px] desktop:rounded-[32px] desktop:p-[64px]">
        <Image
          src={VITRINE_PHOTOS.servicesHero}
          alt="Services & solutions ASUKA SPIRIT"
          fill
          priority
          sizes="(max-width: 1512px) 100vw, 1316px"
          className="pointer-events-none object-cover"
        />
        <div
          aria-hidden="true"
          className="bg-figma-voile-mobile desktop:bg-figma-voile-desktop pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 flex max-w-[760px] flex-col items-start gap-[10px] md:gap-[14px] desktop:gap-[18px]">
          <span className="inline-flex h-[26px] items-center rounded-full bg-blanc/[0.18] px-[14px] text-[12px] font-semibold leading-[14.4px] text-blanc backdrop-blur-sm">
            Services &amp; solutions
          </span>
          <h1 className="text-[32px] font-light leading-[35.2px] text-blanc md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
            La tech, sans les tracas
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-blanc/85 md:hidden">
            Payer en plusieurs fois, protéger et réparer vos appareils.
          </p>
          <p className="hidden max-w-[620px] text-[15px] font-light leading-[24px] text-blanc/90 md:block desktop:text-[20px] desktop:leading-[30px]">
            Payer en plusieurs fois, protéger vos appareils, les faire réparer
            vite et bien : on s&apos;occupe de tout ce qui vient après
            l&apos;achat.
          </p>
          <a
            href="#as-pay"
            className="mt-1 hidden h-[48px] items-center justify-center rounded-[12px] bg-encre-80 px-[20px] text-[16px] font-semibold leading-[24px] text-blanc transition-colors hover:bg-encre md:inline-flex"
          >
            Découvrir nos services
          </a>
        </div>
      </section>

      {/* Service 1 : AS Pay — Photo / 19 Figma (M · Services 72:17741) */}
      <section
        id="as-pay"
        className="grid grid-cols-1 items-center gap-[12px] md:gap-[28px] desktop:grid-cols-[620px_minmax(0,1fr)] desktop:gap-[48px]"
      >
        <div className="relative h-[240px] w-full overflow-hidden rounded-[20px] md:h-[380px] md:rounded-[24px] desktop:h-[520px] desktop:rounded-[32px]">
          <Image
            src={VITRINE_PHOTOS.servicesAsPay}
            alt="AS Pay — paiement en 3, 6 ou 12 mois"
            fill
            sizes="(max-width: 1200px) 100vw, 620px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col items-start gap-[12px] md:gap-[16px]">
          <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
            <WalletIcon size={14} className="hidden md:inline-block" />
            <span>AS Pay</span>
          </span>
          <h2 className="text-[32px] font-light leading-[35.2px] text-encre md:leading-[38px] desktop:text-[48px] desktop:leading-[52.8px]">
            Équipez-vous maintenant, payez à votre rythme
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-encre-70 md:hidden">
            Financement immédiat avec notre banque partenaire, remboursement en
            3, 6 ou 12 mois.
          </p>
          <p className="hidden text-[16px] font-normal leading-[24px] text-encre-70 md:block">
            AS Pay facilite l&apos;accès à la technologie grâce à un paiement
            flexible et évolutif. Financement immédiat via notre banque
            partenaire, remboursement en 3, 6 ou 12 mois.
          </p>

          <ul className="hidden flex-col gap-[10px] pt-1 md:flex">
            {[
              "3, 6 ou 12 mensualités adaptées à votre budget",
              "Décision en quelques minutes, sans dossier lourd",
              "Coût total affiché clairement avant signature",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-[10px] text-[15px] leading-[22px] text-encre"
              >
                <CheckIcon size={16} className="mt-1 shrink-0 text-encre" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Lien simple Mobile (Figma 72:17747) */}
          <Link
            href="/as-pay"
            className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70 md:hidden"
          >
            <span>Simuler mon paiement</span>
            <ArrowUpRightIcon size={16} />
          </Link>

          {/* Actions Desktop & Tablette */}
          <div className="hidden flex-wrap items-center gap-[16px] pt-2 md:flex">
            <a
              href="#simulateur-as-pay"
              className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
            >
              <span>Simuler mon paiement</span>
              <ArrowUpRightIcon size={16} />
            </a>
            <Link
              href="/as-pay"
              className="inline-flex h-[44px] items-center gap-[6px] text-[14px] font-semibold text-encre hover:opacity-75"
            >
              <span>En savoir plus</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Service 2 : Assuk Assur — Photo / 4 Figma (M · Services 72:17751) */}
      <section
        id="assuk-assur"
        className="grid grid-cols-1 items-center gap-[12px] md:gap-[28px] desktop:grid-cols-[minmax(0,1fr)_620px] desktop:gap-[48px]"
      >
        <div className="order-2 flex flex-col items-start gap-[12px] md:gap-[16px] desktop:order-1">
          <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
            <ShieldCheckIcon size={14} className="hidden md:inline-block" />
            <span>Assuk Assur</span>
          </span>
          <h2 className="text-[32px] font-light leading-[35.2px] text-encre md:leading-[38px] desktop:text-[48px] desktop:leading-[52.8px]">
            <span className="md:hidden">
              Votre appareil protégé, l’esprit tranquille
            </span>
            <span className="hidden md:inline">
              Votre appareil protégé, votre esprit tranquille
            </span>
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-encre-70 md:hidden">
            Avec SUNU Assurances : casse, vol, dégâts et surtensions couverts.
            Réparation ou remplacement rapide.
          </p>
          <p className="hidden text-[16px] font-normal leading-[24px] text-encre-70 md:block">
            En partenariat avec SUNU Assurances, Assuk Assur couvre la casse, le
            vol, les dégâts et les surtensions. En cas de sinistre, votre
            appareil est réparé ou remplacé rapidement.
          </p>

          <ul className="hidden flex-col gap-[10px] pt-1 md:flex">
            {[
              "Casse accidentelle, vol caractérisé et surtensions électriques",
              "Déclaration en 2 minutes depuis votre espace client",
              "Réparation prioritaire ou remplacement à neuf",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-[10px] text-[15px] leading-[22px] text-encre"
              >
                <CheckIcon size={16} className="mt-1 shrink-0 text-encre" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Lien simple Mobile (Figma 72:17757) */}
          <Link
            href="/espace-client/assurances"
            className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70 md:hidden"
          >
            <span>Assurer mon appareil</span>
            <ArrowUpRightIcon size={16} />
          </Link>

          {/* Actions Desktop & Tablette */}
          <div className="hidden flex-wrap items-center gap-[16px] pt-2 md:flex">
            <Link
              href="/espace-client/assurances"
              className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
            >
              <span>Assurer mon appareil</span>
              <ArrowUpRightIcon size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-[44px] items-center gap-[6px] text-[14px] font-semibold text-encre hover:opacity-75"
            >
              <span>En savoir plus</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>
        </div>

        <div className="relative order-1 h-[240px] w-full overflow-hidden rounded-[20px] md:h-[380px] md:rounded-[24px] desktop:order-2 desktop:h-[520px] desktop:rounded-[32px]">
          <Image
            src={VITRINE_PHOTOS.servicesAssur}
            alt="Assuk Assur — protection casse, vol et surtensions"
            fill
            sizes="(max-width: 1200px) 100vw, 620px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Service 3 : Docteur Asuka — Photo / 7 Figma (M · Services 72:17761) */}
      <section
        id="docteur-asuka"
        className="grid grid-cols-1 items-center gap-[12px] md:gap-[28px] desktop:grid-cols-[620px_minmax(0,1fr)] desktop:gap-[48px]"
      >
        <div className="relative h-[240px] w-full overflow-hidden rounded-[20px] md:h-[380px] md:rounded-[24px] desktop:h-[520px] desktop:rounded-[32px]">
          <Image
            src={VITRINE_PHOTOS.servicesDocteur}
            alt="Docteur Asuka — réparation multimarque"
            fill
            sizes="(max-width: 1200px) 100vw, 620px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col items-start gap-[12px] md:gap-[16px]">
          <span className="inline-flex h-[26px] items-center gap-1.5 rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
            <ToolsIcon size={14} className="hidden md:inline-block" />
            <span>Docteur Asuka</span>
          </span>
          <h2 className="text-[32px] font-light leading-[35.2px] text-encre md:leading-[38px] desktop:text-[48px] desktop:leading-[52.8px]">
            La réparation multimarque, faite avec soin
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-encre-70 md:hidden">
            Diagnostic gratuit, pièces garanties, à domicile ou en atelier à
            Cotonou.
          </p>
          <p className="hidden text-[16px] font-normal leading-[24px] text-encre-70 md:block">
            Ordinateur, téléphone, montre : nos techniciens diagnostiquent et
            réparent toutes les marques, avec un suivi en temps réel de votre
            appareil.
          </p>

          <ul className="hidden flex-col gap-[10px] pt-1 md:flex">
            {[
              "Diagnostic transparent avant toute intervention",
              "Pièces certifiées et garantie sur chaque réparation",
              "Dépôt en atelier à Cotonou ou collecte à domicile",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-[10px] text-[15px] leading-[22px] text-encre"
              >
                <CheckIcon size={16} className="mt-1 shrink-0 text-encre" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Lien simple Mobile (Figma 72:17767) */}
          <Link
            href="/contact"
            className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70 md:hidden"
          >
            <span>Prendre rendez-vous</span>
            <ArrowUpRightIcon size={16} />
          </Link>

          {/* Actions Desktop & Tablette */}
          <div className="hidden flex-wrap items-center gap-[16px] pt-2 md:flex">
            <Link
              href="/contact"
              className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
            >
              <span>Prendre rendez-vous</span>
              <ArrowUpRightIcon size={16} />
            </Link>
            <Link
              href="/espace-client/reclamations"
              className="inline-flex h-[44px] items-center gap-[6px] text-[14px] font-semibold text-encre hover:opacity-75"
            >
              <span>En savoir plus</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Simulateur AS Pay en 10 secondes (Desktop & Tablette — Figma 72:15639) */}
      <section
        id="simulateur-as-pay"
        className="hidden scroll-mt-[96px] flex-col gap-[24px] md:flex"
      >
        <h2 className="text-[32px] font-light leading-[38px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
          Simulez votre AS Pay en 10 secondes
        </h2>

        <div className="grid grid-cols-1 gap-[20px] desktop:grid-cols-[minmax(0,1fr)_440px] desktop:gap-[24px]">
          {/* Panneau gauche blanc */}
          <div className="shadow-figma-card flex flex-col justify-between gap-[28px] rounded-[24px] bg-blanc p-[24px] desktop:rounded-[32px] desktop:p-[40px]">
            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[14px] font-semibold text-encre-70">
                  Montant de votre achat
                </span>
                <span className="text-[28px] font-light text-encre desktop:text-[36px]">
                  {formatXof(amount)}
                </span>
              </div>

              <div className="relative h-[8px] w-full rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-encre"
                  style={{ width: `${progressPct}%` }}
                />
                <input
                  type="range"
                  min={50000}
                  max={1000000}
                  step={10000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  aria-label="Montant de votre achat"
                />
              </div>

              <div className="flex justify-between text-[12px] text-encre-70">
                <span>50.000 XOF</span>
                <span>1.000.000 XOF</span>
              </div>
            </div>

            <div className="flex flex-col gap-[10px]">
              <span className="text-[14px] font-semibold text-encre-70">
                Durée de remboursement
              </span>
              <div className="inline-flex w-fit items-center gap-[4px] rounded-[12px] bg-surface p-[4px]">
                {DURATIONS.map((d) => {
                  const active = months === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setMonths(d)}
                      className={`rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                        active
                          ? "bg-blanc font-semibold text-encre"
                          : "font-normal text-encre-70 hover:text-encre"
                      }`}
                    >
                      {d} mois
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Panneau droit sombre */}
          <div className="bg-figma-dark-45 shadow-figma-elevated flex flex-col justify-between gap-[24px] rounded-[24px] p-[28px] text-blanc desktop:rounded-[32px] desktop:p-[40px]">
            <div className="flex flex-col gap-[10px]">
              <span className="text-[14px] font-normal text-blanc/75">
                Vous payez
              </span>
              <span className="text-[36px] font-light leading-[42px] text-blanc desktop:text-[44px] desktop:leading-[50px]">
                {formatXof(monthly)} / mois
              </span>
              <p className="text-[14px] font-normal leading-[21px] text-blanc/80">
                pendant {months} mois, apport de 0 XOF. Coût total du crédit
                affiché avant signature.
              </p>
            </div>

            <Link
              href="/as-pay"
              className="inline-flex h-[48px] w-full items-center justify-center rounded-[12px] bg-blanc px-[20px] text-[15px] font-semibold text-encre transition-colors hover:bg-surface"
            >
              Faire ma demande
            </Link>
          </div>
        </div>
      </section>

      {/* Bannière CTA (Desktop & Tablette — Figma 72:15664) */}
      <section className="relative hidden flex-col items-start justify-between gap-[24px] overflow-hidden rounded-[24px] bg-encre p-[28px] text-blanc md:flex md:flex-row md:items-center md:p-[40px] desktop:rounded-[32px] desktop:p-[56px]">
        <Image
          src={FIGMA_GRADIENTS.flamme}
          alt=""
          fill
          sizes="(max-width: 1512px) 100vw, 1316px"
          className="pointer-events-none object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#121212]/45"
        />
        <div className="relative z-10 flex max-w-[680px] flex-col gap-[12px]">
          <h2 className="text-[28px] font-light leading-[34px] text-blanc desktop:text-[44px] desktop:leading-[50px]">
            Une question sur nos services ?
          </h2>
          <p className="text-[15px] font-light leading-[24px] text-blanc/90 desktop:text-[20px] desktop:leading-[30px]">
            Notre équipe vous répond 7 j/7, de 8 h à 20 h, par téléphone ou
            WhatsApp.
          </p>
        </div>
        <Link
          href="/contact"
          className="relative z-10 inline-flex h-[48px] shrink-0 items-center justify-center rounded-[12px] bg-blanc px-[22px] text-[16px] font-semibold leading-[24px] text-encre transition-colors hover:bg-surface"
        >
          Nous contacter
        </Link>
      </section>
    </main>
  );
}
