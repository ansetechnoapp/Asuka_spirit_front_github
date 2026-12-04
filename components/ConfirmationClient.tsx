"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { formatXof } from "@/data/boutique";
import { FIGMA_GRADIENTS } from "@/data/figma-assets";
import { useCart } from "@/components/CartProvider";
import {
  ArrowRightIcon,
  CheckIcon,
  LightningIcon,
  PersonIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/Icons";

export function ConfirmationClient() {
  const { lastOrder } = useCart();

  return (
    <div className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[32px] px-[20px] pb-[80px] pt-[32px] md:px-[40px] desktop:pt-[40px] xl:px-[98px]">
      <nav
        aria-label="Étapes de commande"
        className="mx-auto hidden items-center gap-[12px] md:flex"
      >
        {["Panier", "Livraison", "Paiement", "Confirmation"].map(
          (step, idx) => (
            <React.Fragment key={step}>
              <div className="flex items-center gap-[10px]">
                <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-encre text-blanc">
                  <CheckIcon size={14} />
                </span>
                <span className="text-[14px] font-normal text-encre">
                  {step}
                </span>
              </div>
              {idx < 3 && <span className="h-[2px] w-[48px] bg-encre" />}
            </React.Fragment>
          )
        )}
      </nav>

      <section className="relative flex flex-col items-center gap-[18px] overflow-hidden rounded-[24px] px-[24px] py-[36px] text-center desktop:rounded-[32px] desktop:p-[48px]">
        <Image
          src={FIGMA_GRADIENTS.aurore}
          alt=""
          fill
          priority
          sizes="(max-width: 1512px) 100vw, 1316px"
          className="pointer-events-none object-cover"
        />
        <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-encre text-blanc desktop:h-[88px] desktop:w-[88px]">
          <CheckIcon size={36} />
        </div>

        <h1 className="relative z-10 max-w-[1000px] text-[36px] font-light leading-[42px] text-encre md:text-[48px] md:leading-[54px] desktop:text-[64px] desktop:leading-[67.2px]">
          Merci {lastOrder.customerFirstName}, c’est validé !
        </h1>

        <p className="relative z-10 max-w-[760px] text-[16px] font-light leading-[26px] text-encre-80 desktop:text-[20px] desktop:leading-[30px]">
          Votre commande {lastOrder.orderNumber} est confirmée. Un récapitulatif
          vient de partir vers {lastOrder.customerEmail}.
        </p>

        <div className="relative z-10 mt-2 flex flex-wrap items-center justify-center gap-[12px]">
          <Link
            href="/suivi"
            className="inline-flex h-[42px] items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
          >
            <TruckIcon size={16} />
            <span>Suivre ma commande</span>
          </Link>

          <Link
            href="/boutique"
            className="inline-flex h-[42px] items-center justify-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
          >
            Retour à la boutique
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-[16px] md:grid-cols-3 md:gap-[24px]">
        <div className="shadow-figma-kpi flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
          <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-fond text-encre">
            <LightningIcon size={18} />
          </span>
          <h2 className="text-[16px] font-semibold leading-[24px] text-encre">
            {lastOrder.deliveryLabel}
          </h2>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70">
            {lastOrder.deliverySchedule}
          </p>
        </div>

        <div className="shadow-figma-kpi flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
          <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-fond text-encre">
            <PhoneIcon size={18} />
          </span>
          <h2 className="text-[16px] font-semibold leading-[24px] text-encre">
            Payé avec {lastOrder.paymentMethodLabel}
          </h2>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70">
            {formatXof(lastOrder.totalAmount)} · transaction{" "}
            {lastOrder.transactionRef}
          </p>
        </div>

        <div className="shadow-figma-kpi flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
          <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-fond text-encre">
            <ShieldCheckIcon size={18} />
          </span>
          <h2 className="text-[16px] font-semibold leading-[24px] text-encre">
            {lastOrder.assukAssur ? "Assuk Assur activée" : "Garantie ASUKA"}
          </h2>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70">
            {lastOrder.assukAssur
              ? `Vos ${lastOrder.lineCount} appareils sont protégés dès la livraison.`
              : "Vos appareils bénéficient de la garantie constructeur 2 ans."}
          </p>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-[16px] rounded-[20px] bg-encre p-[24px] text-blanc md:flex-row md:items-center">
        <div className="flex items-center gap-[16px]">
          <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-encre">
            <PersonIcon size={18} />
          </span>
          <div className="flex flex-col gap-[2px]">
            <h2 className="text-[16px] font-semibold leading-[24px] text-blanc">
              Tout se passe maintenant dans votre espace client
            </h2>
            <p className="text-[14px] font-normal leading-[21px] text-blanc/70">
              Factures, garanties, localisation de vos appareils : on a tout
              rangé pour vous.
            </p>
          </div>
        </div>

        <Link
          href="/espace-client"
          className="inline-flex h-[44px] shrink-0 items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
        >
          <ArrowRightIcon size={16} />
          <span>Ouvrir mon espace</span>
        </Link>
      </section>
    </div>
  );
}
