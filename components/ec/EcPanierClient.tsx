"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatXof, PRODUCTS } from "@/data/boutique";
import { useCart } from "@/components/CartProvider";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CreditCardIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  WalletIcon,
} from "@/components/Icons";

const SUBTITLES: Record<string, string> = {
  "revo-corp-5": "Ordinateur de bureau · Argent",
  "as-watch-1": "Montre connectée · Rose poudré",
  "shaka-x4": "Lunettes connectées · Noir",
  "fifa-r": "Ordinateur portable · 8 Go / 512 Go",
};

export function EcPanierClient() {
  const router = useRouter();
  const { items, lineCount, totalAmount, addItem, updateQuantity, removeItem } =
    useCart();

  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [savedVisible, setSavedVisible] = useState(true);

  const discountAmount = Math.round((totalAmount * discountRate) / 100);
  const finalTotal = Math.max(0, totalAmount - discountAmount);

  function handleApplyPromo(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (!code) return;
    if (code === "ASUKA10") {
      setDiscountRate(10);
      setPromoMessage("Code ASUKA10 appliqué (-10 %).");
    } else {
      setDiscountRate(0);
      setPromoMessage("Code promo non reconnu.");
    }
  }

  function handleRestoreSaved() {
    const fifa = PRODUCTS.find((p) => p.id === "fifa-r");
    if (fifa) {
      addItem(fifa, "Standard", 1);
      setSavedVisible(false);
    }
  }

  return (
    <>
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Votre panier
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            {lineCount} articles vous attendent. On vous les garde pendant 7
            jours.
          </p>
        </div>

        <Link
          href="/boutique"
          className="inline-flex h-[42px] w-fit items-center gap-[8px] rounded-[10px] px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
        >
          <ArrowLeftIcon size={16} />
          <span>Continuer mes achats</span>
        </Link>
      </div>

      {/* Grille 2 colonnes : Articles (flex-1) | Récap sombre + Info AS Pay (400px) */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[minmax(0,1fr)_400px]">
        {/* COLONNE GAUCHE */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Articles */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Articles ({lineCount})
            </h2>

            {items.length > 0 ? (
              <div className="flex flex-col divide-y divide-ligne/70">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variant}`}
                    className="flex flex-col gap-[16px] py-[16px] sm:flex-row sm:items-center sm:gap-[20px]"
                  >
                    <Link
                      href={`/boutique/${item.slug}`}
                      className="relative flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-[16px] bg-fond"
                    >
                      <div className="relative h-[74px] w-[74px]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="74px"
                          className="object-contain"
                        />
                      </div>
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                      <Link
                        href={`/boutique/${item.slug}`}
                        className="text-[20px] font-semibold leading-[26px] text-encre hover:opacity-75"
                      >
                        {item.name}
                      </Link>
                      <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                        {SUBTITLES[item.productId] ?? item.variant}
                      </span>
                      <div className="flex items-center gap-[16px] pt-0.5 text-[12px] font-semibold text-encre-70">
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.variant)}
                          className="inline-flex items-center gap-[6px] hover:text-encre"
                        >
                          <TrashIcon size={14} />
                          <span>Retirer</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-[16px] sm:justify-end">
                      <div className="inline-flex h-[46px] items-center gap-[12px] rounded-full border border-ligne p-[6px]">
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
                          className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-fond text-encre hover:bg-surface"
                        >
                          <MinusIcon size={14} />
                        </button>
                        <span className="min-w-[20px] text-center text-[16px] font-semibold text-encre">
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
                          className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-fond text-encre hover:bg-surface"
                        >
                          <PlusIcon size={14} />
                        </button>
                      </div>

                      <span className="min-w-[115px] text-right text-[16px] font-semibold leading-[24px] text-encre">
                        {formatXof(item.priceValue * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center">
                <p className="text-[14px] text-encre-70">
                  Votre panier est actuellement vide.
                </p>
                <Link
                  href="/boutique"
                  className="mt-4 inline-flex h-[42px] items-center rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc"
                >
                  Découvrir la boutique
                </Link>
              </div>
            )}
          </section>

          {/* Widget / Mis de côté (1) */}
          {savedVisible && (
            <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Mis de côté (1)
              </h2>
              <div className="flex flex-col items-start justify-between gap-[14px] sm:flex-row sm:items-center">
                <div className="flex items-center gap-[14px]">
                  <div className="relative flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
                    <div className="relative h-[46px] w-[46px]">
                      <Image
                        src="/assets/products/fifa-r.png"
                        alt="FIFA R"
                        fill
                        sizes="46px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      FIFA R
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      150.000 XOF · En stock
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRestoreSaved}
                  className="inline-flex h-[42px] items-center justify-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
                >
                  Remettre au panier
                </button>
              </div>
            </section>
          )}
        </div>

        {/* COLONNE DROITE (400px) */}
        <aside className="flex flex-col gap-[24px]">
          {/* Récapitulatif sombre */}
          <div className="flex flex-col gap-[18px] rounded-[24px] bg-encre p-[28px] text-blanc">
            <h2 className="text-[20px] font-semibold leading-[26px] text-blanc">
              Récapitulatif
            </h2>

            <form onSubmit={handleApplyPromo}>
              <label htmlFor="ec-cart-promo" className="sr-only">
                Vous avez un code promo ?
              </label>
              <div className="flex h-[51px] items-center justify-between gap-[10px] rounded-[12px] border border-gris px-[16px]">
                <input
                  id="ec-cart-promo"
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Vous avez un code promo ?"
                  className="w-full bg-transparent text-[14px] text-blanc placeholder:text-gris focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Appliquer le code promo"
                  className="shrink-0 text-blanc hover:opacity-75"
                >
                  <ArrowRightIcon size={16} />
                </button>
              </div>
              {promoMessage && (
                <p className="mt-1.5 text-[12px] text-blanc/75">
                  {promoMessage}
                </p>
              )}
            </form>

            <div className="flex flex-col gap-[14px] text-[14px] leading-[21px]">
              <div className="flex justify-between">
                <span>Sous-total</span>
                <span className="font-semibold">{formatXof(totalAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Livraison à Cotonou</span>
                <span className="font-semibold">Offerte</span>
              </div>
              <div className="flex justify-between">
                <span>Réduction</span>
                <span className="font-semibold">
                  {formatXof(discountAmount)}
                </span>
              </div>
            </div>

            <hr className="border-t border-ligne/40" />

            <div className="flex flex-col gap-[4px]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blanc">
                Total
              </span>
              <span className="text-[44px] font-light leading-[52px] text-blanc desktop:text-[48px] desktop:leading-[55.2px]">
                {formatXof(finalTotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => router.push("/paiement?method=as-pay")}
              className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[16px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
            >
              <WalletIcon size={16} />
              <span>Payer en plusieurs fois avec AS Pay</span>
            </button>

            <button
              type="button"
              onClick={() => router.push("/paiement")}
              className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-gris bg-encre px-[16px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
            >
              <CreditCardIcon size={16} />
              <span>Payer maintenant</span>
            </button>

            <div className="flex items-center gap-[8px] text-[12px] text-gris">
              <LockIcon size={14} className="shrink-0" />
              <span>Paiement sécurisé · FedaPay, KkiaPay, Mobile Money</span>
            </div>
          </div>

          {/* Info AS Pay */}
          <div className="flex flex-col gap-[8px] rounded-[20px] bg-blanc p-[20px]">
            <div className="flex items-center gap-[10px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                <WalletIcon size={18} />
              </span>
              <h3 className="text-[16px] font-semibold leading-[24px] text-encre">
                AS Pay, c’est quoi ?
              </h3>
            </div>
            <p className="text-[14px] font-normal leading-[21px] text-encre-70">
              Repartez avec votre appareil aujourd’hui et réglez en 3, 6 ou 12
              mois. Le financement est validé en quelques minutes avec notre
              banque partenaire.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
