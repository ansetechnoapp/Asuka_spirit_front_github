"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatXof } from "@/data/boutique";
import { CART_PAYMENT_LOGOS, FIGMA_GRADIENTS } from "@/data/figma-assets";
import { useCart } from "@/components/CartProvider";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  WalletIcon,
} from "@/components/Icons";

export function CartClient() {
  const router = useRouter();
  const {
    items,
    lineCount,
    selectedAmount,
    totalAmount,
    updateQuantity,
    toggleSelected,
    removeItem,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [promoFeedback, setPromoFeedback] = useState("");

  const activeSubtotal = selectedAmount > 0 ? selectedAmount : totalAmount;
  const discountValue = Math.round((activeSubtotal * discountRate) / 100);
  const finalTotal = Math.max(0, activeSubtotal - discountValue);

  function handleApplyPromo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === "ASUKA10") {
      setDiscountRate(10);
      setPromoFeedback("Code ASUKA10 appliqué (-10 %).");
    } else {
      setDiscountRate(0);
      setPromoFeedback("Code promo non reconnu.");
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto my-12 flex max-w-[560px] flex-col items-center rounded-[24px] bg-blanc p-[32px] text-center desktop:p-[48px]">
        <h1 className="text-[28px] font-light text-encre desktop:text-[36px]">
          Votre panier est vide
        </h1>
        <p className="mt-2 text-[14px] leading-[21px] text-encre-70">
          Découvrez nos ordinateurs, lunettes et montres ASUKA SPIRIT livrés en
          48 h à Cotonou.
        </p>
        <Link
          href="/boutique"
          className="mt-6 inline-flex h-[44px] items-center justify-center gap-2 rounded-[10px] bg-encre px-[24px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
        >
          <span>Continuer mes achats</span>
          <ArrowRightIcon size={16} />
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* =====================================================================
          DESKTOP (>= 1200px) — Frame Figma Panier 1:538 (1512 x 982)
         ===================================================================== */}
      <div className="relative hidden min-h-[calc(100vh-71px)] w-full overflow-hidden bg-fond desktop:flex">
        {/* Panneau décoratif dégradé à droite derrière la carte récap (Figma 1:546, 560 x 1015) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-0 w-[37%] max-w-[560px]"
        >
          <Image
            src={FIGMA_GRADIENTS.magenta}
            alt=""
            fill
            sizes="560px"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1512px] flex-1 flex-col px-12 pb-[64px] pt-[56px] xl:px-[166px]">
          {/* Retour / Panier */}
          <Link
            href="/boutique"
            className="inline-flex w-fit items-center gap-[8px] text-[16px] font-semibold leading-[19.5px] text-encre transition-opacity hover:opacity-70"
          >
            <ArrowLeftIcon size={28} />
            <span>Panier</span>
          </Link>

          {/* Grille 2 colonnes : 708px gauche | 350px carte sombre droite */}
          <div className="mt-[48px] flex flex-1 items-start justify-between gap-[48px]">
            {/* Liste des articles */}
            <div className="flex w-full max-w-[708px] flex-col gap-[20px]">
              {items.map((item, idx) => {
                const lineTotal = item.priceValue * item.quantity;
                const lineTotalNum = formatXof(lineTotal).replace(" XOF", "");

                return (
                  <React.Fragment key={`${item.productId}-${item.variant}`}>
                    <div className="flex items-center justify-between gap-[16px]">
                      {/* Checkbox + Vignette + Titre/Prix unitaire */}
                      <div className="flex w-[358px] shrink-0 items-center gap-[12px] pr-[24px]">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={item.selected}
                          aria-label={`Sélectionner ${item.name}`}
                          onClick={() =>
                            toggleSelected(item.productId, item.variant)
                          }
                          className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[6px] border border-encre transition-colors ${
                            item.selected
                              ? "bg-encre text-blanc"
                              : "bg-transparent"
                          }`}
                        >
                          {item.selected && <CheckIcon size={12} />}
                        </button>

                        <Link
                          href={`/boutique/${item.slug}`}
                          className="relative h-[70px] w-[70px] shrink-0"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="70px"
                            className="object-contain"
                          />
                        </Link>

                        <div className="flex min-w-0 flex-col gap-[4px]">
                          <Link
                            href={`/boutique/${item.slug}`}
                            className="text-[20px] font-light leading-[24.4px] text-encre hover:opacity-75"
                          >
                            {item.name}
                          </Link>
                          <span className="text-[14px] font-medium leading-[17.1px] text-encre">
                            {item.priceFormatted}
                          </span>
                        </div>
                      </div>

                      {/* Quantité pilule + Sous-total + Supprimer X */}
                      <div className="flex flex-1 items-center justify-between gap-4">
                        <div className="inline-flex h-[48px] shrink-0 items-center gap-[14px] rounded-full border border-ligne bg-blanc/80 p-[5px]">
                          <button
                            type="button"
                            aria-label={`Diminuer ${item.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.variant,
                                item.quantity - 1
                              )
                            }
                            className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre hover:border-encre"
                          >
                            <MinusIcon size={14} />
                          </button>
                          <span className="min-w-[20px] text-center text-[16px] font-semibold leading-[24px] text-encre">
                            {String(item.quantity).padStart(2, "0")}
                          </span>
                          <button
                            type="button"
                            aria-label={`Augmenter ${item.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.variant,
                                item.quantity + 1
                              )
                            }
                            className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre hover:border-encre"
                          >
                            <PlusIcon size={14} />
                          </button>
                        </div>

                        <div className="w-[120px] text-left text-[20px] font-light leading-[24.4px] text-encre">
                          <div>{lineTotalNum}</div>
                          <div>XOF</div>
                        </div>

                        <button
                          type="button"
                          aria-label={`Retirer ${item.name}`}
                          onClick={() =>
                            removeItem(item.productId, item.variant)
                          }
                          className="flex h-[36px] w-[36px] shrink-0 items-center justify-center text-encre transition-opacity hover:opacity-60"
                        >
                          <CloseIcon size={18} />
                        </button>
                      </div>
                    </div>

                    {idx < items.length - 1 && (
                      <hr className="border-t border-[#E9E9E9]" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Carte Récapitulatif Sombre Desktop (350px, bg:#222222, r:24px, p:24px) */}
            <aside className="shadow-figma-elevated flex w-[350px] shrink-0 flex-col gap-[36px] rounded-[24px] bg-encre p-[24px] text-blanc">
              {/* Code promo + Réduction + Autres frais */}
              <div className="flex flex-col gap-[10px]">
                <form onSubmit={handleApplyPromo}>
                  <label htmlFor="promo-desktop" className="sr-only">
                    Code promo
                  </label>
                  <div className="flex h-[45px] items-center justify-between rounded-[12px] border border-fond px-[20px] py-[14px]">
                    <input
                      id="promo-desktop"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Code promo"
                      className="w-full bg-transparent text-[14px] text-fond placeholder:text-fond/80 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Appliquer le code promo"
                      className="ml-2 shrink-0 text-fond hover:opacity-75"
                    >
                      <ArrowRightIcon size={16} />
                    </button>
                  </div>
                  {promoFeedback && (
                    <p className="mt-1.5 text-[12px] text-blanc/75">
                      {promoFeedback}
                    </p>
                  )}
                </form>

                <div className="mt-1 flex items-center justify-between text-[14px] leading-[17.1px]">
                  <span className="font-normal text-blanc">Réduction :</span>
                  <span className="font-semibold text-blanc">
                    {discountRate}%
                  </span>
                </div>

                <hr className="border-t border-[#E9E9E9]/30" />

                <div className="flex items-center justify-between text-[14px] leading-[17.1px]">
                  <span className="font-normal text-blanc">Autres frais :</span>
                  <span className="font-semibold text-blanc">0 XOF</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex flex-col gap-[16px]">
                <span className="text-[24px] font-light leading-[29.3px] text-blanc">
                  Total :
                </span>
                <div className="text-[48px] font-light leading-[58.5px] text-blanc">
                  {formatXof(finalTotal)}
                </div>
              </div>

              {/* Boutons paiement — Logos FedaPay & KkiaPay officiels Figma (1:574, 1:576) */}
              <div className="flex flex-col gap-[16px]">
                <button
                  type="button"
                  onClick={() => router.push("/paiement?method=as-pay")}
                  className="inline-flex h-[48px] w-full items-center justify-center rounded-[12px] bg-blanc/90 px-[16px] py-[12px] text-[16px] font-semibold leading-[24px] text-encre transition-colors hover:bg-blanc"
                >
                  Payer avec AS Pay
                </button>

                <div className="flex items-center gap-[14px]">
                  <span className="h-px flex-1 bg-[#E9E9E9]/50" />
                  <span className="text-[14px] font-normal text-blanc">
                    Ou payer avec
                  </span>
                  <span className="h-px flex-1 bg-[#E9E9E9]/50" />
                </div>

                <div className="grid grid-cols-2 gap-[16px]">
                  <button
                    type="button"
                    aria-label="Payer avec FedaPay"
                    onClick={() => router.push("/paiement?method=card")}
                    className="inline-flex h-[50px] items-center justify-center rounded-[12px] bg-blanc/90 px-[14px] transition-all hover:bg-blanc"
                  >
                    <span className="relative h-[20px] w-[100px]">
                      <Image
                        src={CART_PAYMENT_LOGOS.fedapay}
                        alt="FedaPay"
                        fill
                        sizes="100px"
                        className="object-contain"
                      />
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label="Payer avec KkiaPay"
                    onClick={() => router.push("/paiement?method=mtn")}
                    className="inline-flex h-[50px] items-center justify-center overflow-hidden rounded-[12px] bg-blanc/90 px-[12px] transition-all hover:bg-blanc"
                  >
                    <span className="relative h-[30px] w-[112px] overflow-hidden">
                      <Image
                        src={CART_PAYMENT_LOGOS.kkiapay}
                        alt="KkiaPay"
                        fill
                        sizes="112px"
                        className="scale-[1.7] object-contain"
                      />
                    </span>
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE (< 768px) & TABLETTE (768px - 1199px)
          Frames Figma M · Panier (66:11749) & T · Panier (66:11589)
         ===================================================================== */}
      <div className="flex flex-col bg-fond pb-[40px] md:pb-[56px] desktop:hidden">
        {/* En-tête */}
        <div className="flex flex-col gap-[6px] px-[20px] pb-[8px] pt-[24px] md:px-[40px]">
          <Link
            href="/boutique"
            className="inline-flex w-fit items-center gap-[8px] text-[14px] font-normal leading-[21px] text-encre-70"
          >
            <ArrowLeftIcon size={18} className="text-encre" />
            <span>Continuer mes achats</span>
          </Link>
          <h1 className="text-[32px] font-light leading-[35.2px] text-encre md:text-[48px] md:leading-[52.8px]">
            Mon panier
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70">
            {lineCount} article{lineCount > 1 ? "s" : ""} · on vous les garde 7
            jours
          </p>
        </div>

        {/* Liste des articles Mobile & Tablette */}
        <div className="flex flex-col gap-[12px] px-[20px] py-[16px] md:px-[40px]">
          {items.map((item) => (
            <div
              key={`m-${item.productId}-${item.variant}`}
              className="shadow-figma-card flex items-center gap-[14px] rounded-[16px] bg-blanc p-[14px]"
            >
              <Link
                href={`/boutique/${item.slug}`}
                className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[12px] bg-fond"
              >
                <div className="relative h-[58px] w-[58px]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="58px"
                    className="object-contain"
                  />
                </div>
              </Link>

              <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/boutique/${item.slug}`}
                    className="truncate text-[16px] font-semibold text-encre"
                  >
                    {item.name}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Retirer ${item.name}`}
                    onClick={() => removeItem(item.productId, item.variant)}
                    className="text-encre-70 hover:text-encre"
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>

                <span className="text-[14px] font-semibold text-encre">
                  {formatXof(item.priceValue * item.quantity)}
                </span>

                <div className="inline-flex h-[36px] w-fit items-center gap-[10px] rounded-full border border-ligne p-[3px]">
                  <button
                    type="button"
                    aria-label={`Diminuer ${item.name}`}
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.variant,
                        item.quantity - 1
                      )
                    }
                    className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-fond text-encre"
                  >
                    <MinusIcon size={12} />
                  </button>
                  <span className="min-w-[18px] text-center text-[13px] font-semibold text-encre">
                    {String(item.quantity).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    aria-label={`Augmenter ${item.name}`}
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.variant,
                        item.quantity + 1
                      )
                    }
                    className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-fond text-encre"
                  >
                    <PlusIcon size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Code promo + Récap Mobile & Tablette */}
        <div className="flex flex-col gap-[16px] px-[20px] pt-[8px] md:px-[40px]">
          <form
            onSubmit={handleApplyPromo}
            className="flex items-center gap-[8px] rounded-[14px] bg-blanc p-[12px]"
          >
            <label htmlFor="promo-mobile" className="sr-only">
              Code promo
            </label>
            <input
              id="promo-mobile"
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Code promo (ex. ASUKA10)"
              className="h-[40px] flex-1 bg-transparent px-2 text-[14px] text-encre placeholder:text-gris focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-[40px] items-center justify-center rounded-[10px] bg-encre px-[16px] text-[13px] font-semibold text-blanc"
            >
              Appliquer
            </button>
          </form>
          {promoFeedback && (
            <p className="text-[12px] font-semibold text-encre-70">
              {promoFeedback}
            </p>
          )}

          {/* Récap sombre Tablette & Mobile */}
          <div className="flex flex-col gap-[16px] rounded-[20px] bg-encre p-[20px] text-blanc">
            <div className="flex justify-between text-[14px]">
              <span className="text-blanc/80">Sous-total</span>
              <span className="font-semibold">{formatXof(activeSubtotal)}</span>
            </div>
            <div className="flex justify-between text-[14px]">
              <span className="text-blanc/80">Réduction</span>
              <span className="font-semibold">{discountRate}%</span>
            </div>
            <div className="flex justify-between text-[14px]">
              <span className="text-blanc/80">Livraison</span>
              <span className="font-semibold">Offerte</span>
            </div>
            <hr className="border-t border-blanc/20" />
            <div className="flex items-baseline justify-between">
              <span className="text-[16px] font-light text-blanc/85">
                Total
              </span>
              <span className="text-[28px] font-light text-blanc">
                {formatXof(finalTotal)}
              </span>
            </div>

            <div className="flex flex-col gap-[12px] pt-2">
              <button
                type="button"
                onClick={() => router.push("/paiement?method=as-pay")}
                className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
              >
                <WalletIcon size={16} />
                <span>Payer avec AS Pay</span>
              </button>

              <div className="flex items-center gap-[10px]">
                <span className="h-px flex-1 bg-ligne/40" />
                <span className="text-[12px] font-normal leading-[16.8px] text-blanc">
                  Ou payer avec
                </span>
                <span className="h-px flex-1 bg-ligne/40" />
              </div>

              <div className="grid grid-cols-3 gap-[10px]">
                <button
                  type="button"
                  onClick={() => router.push("/paiement?method=card")}
                  className="inline-flex h-[45px] items-center justify-center rounded-[10px] bg-surface px-[8px] text-[13px] font-semibold leading-[21px] text-encre transition-colors hover:bg-blanc md:text-[14px]"
                >
                  FedaPay
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/paiement?method=mtn")}
                  className="inline-flex h-[45px] items-center justify-center rounded-[10px] bg-surface px-[8px] text-[13px] font-semibold leading-[21px] text-encre transition-colors hover:bg-blanc md:text-[14px]"
                >
                  KkiaPay
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/paiement?method=moov")}
                  className="inline-flex h-[45px] items-center justify-center whitespace-nowrap rounded-[10px] bg-surface px-[4px] text-[11px] font-semibold leading-[21px] text-encre transition-colors hover:bg-blanc sm:text-[13px] md:text-[14px]"
                >
                  Mobile Money
                </button>
              </div>

              <div className="flex items-center gap-[8px] pt-1 text-[12px] font-normal leading-[16.8px] text-gris">
                <LockIcon size={14} />
                <span>Paiement 100 % sécurisé</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
