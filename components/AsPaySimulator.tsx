"use client";

import React, { useState } from "react";
import Link from "next/link";
import { formatXof, PRODUCTS } from "@/data/boutique";
import { ArrowLeftIcon, CheckIcon } from "@/components/Icons";

const DURATIONS = [3, 6, 12] as const;

export function AsPaySimulator() {
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [months, setMonths] = useState<(typeof DURATIONS)[number]>(6);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  const total = selectedProduct.priceValue;
  const downPayment = Math.round((total * downPaymentPercent) / 100);
  const financed = total - downPayment;
  const monthlyPayment = Math.round(financed / months);

  function handleRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="flex flex-col gap-[24px] desktop:gap-[40px]">
      <div className="flex flex-col items-start gap-[14px]">
        <Link
          href="/boutique"
          className="inline-flex items-center gap-2 text-[14px] font-semibold text-encre-70 hover:text-encre"
        >
          <ArrowLeftIcon size={16} />
          <span>Retour à la boutique</span>
        </Link>
        <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold text-encre">
          AS Pay
        </span>
        <h1 className="max-w-[900px] text-[32px] font-light leading-[39px] text-encre md:text-[48px] md:leading-[58px] desktop:text-[56px] desktop:leading-[68px]">
          Simulez votre paiement en plusieurs fois
        </h1>
        <p className="max-w-[680px] text-[16px] font-light leading-[26px] text-encre-70 desktop:text-[20px] desktop:leading-[30px]">
          Choisissez votre appareil, votre apport et la durée (3, 6 ou 12 mois)
          avec notre banque partenaire. Réponse en quelques minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[24px] desktop:grid-cols-12 desktop:gap-[36px]">
        {/* Paramètres */}
        <div className="flex flex-col gap-[24px] rounded-[24px] bg-blanc p-[24px] desktop:col-span-7 desktop:rounded-[32px] desktop:p-[36px]">
          {/* Choix produit */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="aspay-product"
              className="text-[14px] font-semibold text-encre"
            >
              Produit à financer
            </label>
            <select
              id="aspay-product"
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="h-[48px] rounded-[12px] border border-ligne bg-blanc px-4 text-[14px] font-semibold text-encre focus:border-encre focus:outline-none"
            >
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {p.priceFormatted}
                </option>
              ))}
            </select>
          </div>

          {/* Durée */}
          <div className="flex flex-col gap-2">
            <span className="text-[14px] font-semibold text-encre">
              Durée de remboursement
            </span>
            <div className="grid grid-cols-3 gap-[10px]">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={months === d}
                  onClick={() => setMonths(d)}
                  className={`h-[44px] rounded-full text-[14px] font-semibold transition-colors ${
                    months === d
                      ? "bg-encre text-blanc"
                      : "border border-ligne bg-blanc text-encre hover:border-encre"
                  }`}
                >
                  {d} mois
                </button>
              ))}
            </div>
          </div>

          {/* Apport initial */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-[14px]">
              <label htmlFor="aspay-downpayment" className="font-semibold text-encre">
                Apport initial ({downPaymentPercent} %)
              </label>
              <span className="font-semibold text-encre">
                {formatXof(downPayment)}
              </span>
            </div>
            <input
              id="aspay-downpayment"
              type="range"
              min={0}
              max={50}
              step={10}
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-[#222222]"
            />
            <div className="flex justify-between text-[12px] text-encre-70">
              <span>0 %</span>
              <span>20 %</span>
              <span>50 %</span>
            </div>
          </div>
        </div>

        {/* Résultat sombre style bandeau AS Pay */}
        <div className="flex flex-col justify-between gap-[24px] rounded-[24px] bg-encre p-[24px] text-blanc desktop:col-span-5 desktop:rounded-[32px] desktop:p-[36px]">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit rounded-full bg-blanc/[0.18] px-[14px] py-[6px] text-[12px] font-semibold text-blanc">
              Estimation mensuelle
            </span>
            <div>
              <p className="text-[36px] font-light leading-[44px] text-blanc desktop:text-[44px]">
                {formatXof(monthlyPayment)}
                <span className="text-[16px] font-normal text-blanc/70">
                  {" "}
                  / mois
                </span>
              </p>
              <p className="mt-1 text-[14px] text-blanc/70">
                Pendant {months} mois pour {selectedProduct.name}
              </p>
            </div>

            <div className="flex flex-col gap-2 border-t border-blanc/15 pt-4 text-[14px]">
              <div className="flex justify-between text-blanc/75">
                <span>Prix comptant</span>
                <span>{formatXof(total)}</span>
              </div>
              <div className="flex justify-between text-blanc/75">
                <span>Apport aujourd’hui</span>
                <span>{formatXof(downPayment)}</span>
              </div>
              <div className="flex justify-between font-semibold text-blanc">
                <span>Reste à financer</span>
                <span>{formatXof(financed)}</span>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="flex items-start gap-3 rounded-[14px] bg-blanc/10 p-4 text-[14px] text-blanc">
              <CheckIcon size={18} className="mt-0.5 shrink-0 text-[#1E9E5A]" />
              <p>
                Demande reçue ! Un conseiller AS Pay vous rappelle au{" "}
                <strong>{phone}</strong> pour finaliser votre dossier.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRequest} className="flex flex-col gap-3">
              <label htmlFor="aspay-phone" className="sr-only">
                Votre numéro de téléphone
              </label>
              <input
                id="aspay-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Votre numéro (+229 ...)"
                className="h-[45px] w-full rounded-[10px] border border-blanc/25 bg-blanc/10 px-4 text-[14px] text-blanc placeholder:text-blanc/60 focus:border-blanc focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-[44px] w-full items-center justify-center rounded-[10px] bg-blanc text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
              >
                Demander une pré-validation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
