"use client";

import React, { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { formatXof } from "@/data/boutique";
import { useCart } from "@/components/CartProvider";
import { ToggleSwitch } from "@/components/ToggleSwitch";
import {
  ArrowLeftIcon,
  BagIcon,
  CheckIcon,
  CreditCardIcon,
  HouseIcon,
  LightningIcon,
  LockIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TruckIcon,
  WalletIcon,
} from "@/components/Icons";

type AddressId = "domicile" | "bureau" | "custom";
type DeliveryId = "express" | "standard" | "retrait";
type PaymentId = "mtn" | "moov" | "card" | "as-pay";
type AsPayMonths = 3 | 6 | 12;

function CheckoutClientInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { items, totalCount, totalAmount, saveOrder } = useCart();

  const urlMethodParam = searchParams.get("method");
  const defaultPayment: PaymentId =
    urlMethodParam === "mtn" ||
    urlMethodParam === "moov" ||
    urlMethodParam === "card" ||
    urlMethodParam === "as-pay"
      ? urlMethodParam
      : "mtn";

  const [addressId, setAddressId] = useState<AddressId>("domicile");
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [customAddress, setCustomAddress] = useState("");
  const [deliveryId, setDeliveryId] = useState<DeliveryId>("express");
  const [paymentOverride, setPaymentOverride] = useState<{
    param: string | null;
    value: PaymentId;
  } | null>(null);
  const [momoNumber, setMomoNumber] = useState("+229 01 97 48 47 12");
  const [asPayMonths, setAsPayMonths] = useState<AsPayMonths>(3);
  const [cardGateway, setCardGateway] = useState<"fedapay" | "kkiapay">(
    "fedapay"
  );
  const [assukAssur, setAssukAssur] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const paymentId: PaymentId =
    paymentOverride?.param === urlMethodParam
      ? paymentOverride.value
      : defaultPayment;

  function selectPayment(next: PaymentId) {
    setPaymentOverride({ param: urlMethodParam, value: next });
  }

  const deliveryFee = deliveryId === "standard" ? 2000 : 0;
  const deliveryLabel =
    deliveryId === "express"
      ? "Livraison express"
      : deliveryId === "standard"
        ? "Livraison standard"
        : "Retrait en boutique";
  const deliveryFeeText =
    deliveryId === "express"
      ? "Offerte"
      : deliveryId === "standard"
        ? "2.000 XOF"
        : "Gratuit";

  const finalTotal = totalAmount + deliveryFee;
  const monthly12 = formatXof(finalTotal / 12);
  const selectedAsPayMonthly = formatXof(finalTotal / asPayMonths);

  function handlePay() {
    if (addressId === "custom" && !customAddress.trim()) {
      setErrorMsg("Veuillez saisir votre nouvelle adresse de livraison.");
      return;
    }
    if (
      (paymentId === "mtn" || paymentId === "moov") &&
      momoNumber.replace(/\D/g, "").length < 8
    ) {
      setErrorMsg("Veuillez saisir un numéro Mobile Money valide.");
      return;
    }
    setErrorMsg("");

    const paymentLabels: Record<PaymentId, string> = {
      mtn: "MTN MoMo",
      moov: "Moov Money",
      card: `Carte bancaire (${cardGateway === "fedapay" ? "FedaPay" : "KkiaPay"})`,
      "as-pay": `AS Pay (${asPayMonths}× ${selectedAsPayMonthly})`,
    };

    const addrDetail =
      addressId === "domicile"
        ? "Domicile, Haie Vive"
        : addressId === "bureau"
          ? "Bureau, Ganhi"
          : customAddress.trim() || "Cotonou";

    const schedule =
      deliveryId === "express"
        ? `Demain, 13 oct., entre 9 h et 12 h au ${addrDetail}.`
        : deliveryId === "standard"
          ? `Sous 3 à 5 jours ouvrés au ${addrDetail}.`
          : "Dès aujourd’hui 16 h à l’Asuka Store Cotonou.";

    saveOrder({
      orderNumber: "AS-2026-1049",
      customerFirstName: "Kofi",
      customerEmail: "kofi.mensah@gmail.com",
      addressLabel:
        addressId === "domicile"
          ? "Domicile"
          : addressId === "bureau"
            ? "Bureau"
            : "Nouvelle adresse",
      addressDetail: addrDetail,
      deliveryLabel,
      deliverySchedule: schedule,
      deliveryFee,
      paymentMethodLabel: paymentLabels[paymentId],
      transactionRef: "MP261012.1402.A77",
      assukAssur,
      totalAmount: finalTotal,
      itemCount: totalCount,
      lineCount: items.length,
    });

    router.push("/confirmation");
  }

  return (
    <>
      {/* =====================================================================
          DESKTOP & TABLETTE (>= 768px) — Frame Figma Paiement 67:12495
         ===================================================================== */}
      <div className="hidden w-full flex-col bg-fond md:flex">
        <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-[32px] px-[40px] pb-[80px] pt-[40px] xl:px-[98px]">
          {/* Barre superieure : Retour au panier + Stepper 4 etapes */}
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Link
              href="/panier"
              className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70"
            >
              <ArrowLeftIcon size={18} />
              <span>Retour au panier</span>
            </Link>

            <nav
              aria-label="Étapes de commande"
              className="flex items-center gap-[12px]"
            >
              <div className="flex items-center gap-[10px]">
                <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-encre text-blanc">
                  <CheckIcon size={14} />
                </span>
                <span className="text-[14px] font-normal text-encre">
                  Panier
                </span>
              </div>
              <span className="h-[2px] w-[48px] bg-encre" />

              <div className="flex items-center gap-[10px]">
                <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-encre text-blanc">
                  <CheckIcon size={14} />
                </span>
                <span className="text-[14px] font-normal text-encre">
                  Livraison
                </span>
              </div>
              <span className="h-[2px] w-[48px] bg-encre" />

              <div className="flex items-center gap-[10px]">
                <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-encre text-[12px] font-semibold text-blanc">
                  3
                </span>
                <span className="text-[14px] font-semibold text-encre">
                  Paiement
                </span>
              </div>
              <span className="h-[2px] w-[48px] bg-ligne" />

              <div className="flex items-center gap-[10px]">
                <span className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-surface text-[12px] font-semibold text-encre-70">
                  4
                </span>
                <span className="text-[14px] font-normal text-encre-70">
                  Confirmation
                </span>
              </div>
            </nav>
          </div>

          {/* Titre */}
          <h1 className="text-[40px] font-light leading-[46px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
            Encore deux minutes et c&apos;est à vous
          </h1>

          {/* Grille 2 colonnes : 836px formulaire | 440px recap sombre */}
          <div className="grid grid-cols-1 items-start gap-[32px] desktop:grid-cols-[minmax(0,1fr)_440px] desktop:gap-[40px]">
            {/* COLONNE GAUCHE */}
            <div className="flex flex-col gap-[28px]">
              {/* 1. Ou livrons-nous ? */}
              <section className="flex flex-col gap-[14px]">
                <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                  1. Où livrons-nous ?
                </h2>

                <div className="grid grid-cols-1 gap-[14px] lg:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setAddressId("domicile")}
                    className={`flex items-center gap-[14px] rounded-[16px] bg-blanc p-[18px] text-left transition-colors ${
                      addressId === "domicile"
                        ? "border-[1.5px] border-encre"
                        : "border border-ligne hover:border-encre"
                    }`}
                  >
                    <span
                      className={`h-[20px] w-[20px] shrink-0 rounded-full bg-blanc ${
                        addressId === "domicile"
                          ? "border-[6px] border-encre"
                          : "border-[1.5px] border-ligne"
                      }`}
                    />
                    <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                      <HouseIcon size={18} />
                    </span>
                    <span className="flex flex-col gap-[2px]">
                      <span className="text-[14px] font-semibold leading-[21px] text-encre">
                        Domicile
                      </span>
                      <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                        Lot 1245, Haie Vive, Cotonou · Kofi Mensah · +229 01 97
                        48 47 12
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAddressId("bureau")}
                    className={`flex items-center gap-[14px] rounded-[16px] bg-blanc p-[18px] text-left transition-colors ${
                      addressId === "bureau"
                        ? "border-[1.5px] border-encre"
                        : "border border-ligne hover:border-encre"
                    }`}
                  >
                    <span
                      className={`h-[20px] w-[20px] shrink-0 rounded-full bg-blanc ${
                        addressId === "bureau"
                          ? "border-[6px] border-encre"
                          : "border-[1.5px] border-ligne"
                      }`}
                    />
                    <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                      <HouseIcon size={18} />
                    </span>
                    <span className="flex flex-col gap-[2px]">
                      <span className="text-[14px] font-semibold leading-[21px] text-encre">
                        Bureau
                      </span>
                      <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                        Immeuble Kougbénou, Ganhi, Cotonou
                      </span>
                    </span>
                  </button>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewAddress((prev) => !prev);
                      setAddressId("custom");
                    }}
                    className="text-[14px] font-semibold leading-[21px] text-encre hover:opacity-70"
                  >
                    + Ajouter une nouvelle adresse
                  </button>
                  {showNewAddress && (
                    <div className="mt-3 rounded-[16px] border border-ligne bg-blanc p-4">
                      <label
                        htmlFor="custom-address"
                        className="mb-1.5 block text-[13px] font-semibold text-encre"
                      >
                        Adresse de livraison à Cotonou
                      </label>
                      <input
                        id="custom-address"
                        type="text"
                        value={customAddress}
                        onChange={(e) => {
                          setCustomAddress(e.target.value);
                          setErrorMsg("");
                        }}
                        placeholder="Quartier, rue, repère..."
                        className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-4 text-[14px] text-encre focus:border-encre focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              </section>

              {/* 2. Quand la voulez-vous ? */}
              <section className="flex flex-col gap-[14px]">
                <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                  2. Quand la voulez-vous ?
                </h2>

                <div className="flex flex-col gap-[14px]">
                  {[
                    {
                      id: "express" as const,
                      title: "Express à Cotonou",
                      subtitle: "Demain avant 12 h",
                      price: "Offerte",
                      icon: <LightningIcon size={18} />,
                    },
                    {
                      id: "standard" as const,
                      title: "Standard partout au Bénin",
                      subtitle: "3 à 5 jours ouvrés",
                      price: "2.000 XOF",
                      icon: <TruckIcon size={18} />,
                    },
                    {
                      id: "retrait" as const,
                      title: "Retrait en boutique",
                      subtitle: "Asuka Store Cotonou, dès aujourd’hui 16 h",
                      price: "Gratuit",
                      icon: <BagIcon size={18} />,
                    },
                  ].map((opt) => {
                    const active = deliveryId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDeliveryId(opt.id)}
                        className={`flex items-center justify-between gap-[14px] rounded-[16px] bg-blanc p-[18px] text-left transition-colors ${
                          active
                            ? "border-[1.5px] border-encre"
                            : "border border-ligne hover:border-encre"
                        }`}
                      >
                        <div className="flex items-center gap-[14px]">
                          <span
                            className={`h-[20px] w-[20px] shrink-0 rounded-full bg-blanc ${
                              active
                                ? "border-[6px] border-encre"
                                : "border-[1.5px] border-ligne"
                            }`}
                          />
                          <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                            {opt.icon}
                          </span>
                          <span className="flex flex-col gap-[2px]">
                            <span className="text-[14px] font-semibold leading-[21px] text-encre">
                              {opt.title}
                            </span>
                            <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                              {opt.subtitle}
                            </span>
                          </span>
                        </div>
                        <span className="shrink-0 text-[14px] font-semibold text-encre">
                          {opt.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 3. Comment souhaitez-vous payer ? */}
              <section className="flex flex-col gap-[14px]">
                <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                  3. Comment souhaitez-vous payer ?
                </h2>

                <div className="flex flex-col gap-[14px]">
                  {/* MTN MoMo */}
                  <div
                    className={`rounded-[16px] bg-blanc p-[18px] transition-colors ${
                      paymentId === "mtn"
                        ? "border-[1.5px] border-encre"
                        : "border border-ligne hover:border-encre"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectPayment("mtn")}
                      className="flex w-full items-center gap-[14px] text-left"
                    >
                      <span
                        className={`h-[20px] w-[20px] shrink-0 rounded-full bg-blanc ${
                          paymentId === "mtn"
                            ? "border-[6px] border-encre"
                            : "border-[1.5px] border-ligne"
                        }`}
                      />
                      <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                        <PhoneIcon size={18} />
                      </span>
                      <span className="flex flex-col gap-[2px]">
                        <span className="text-[14px] font-semibold leading-[21px] text-encre">
                          MTN Mobile Money
                        </span>
                        <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                          Validation instantanée sur votre téléphone
                        </span>
                      </span>
                    </button>

                    {paymentId === "mtn" && (
                      <div className="mt-4 pl-[34px]">
                        <label
                          htmlFor="mtn-phone"
                          className="mb-1.5 block text-[12px] font-semibold text-encre"
                        >
                          Numéro MTN MoMo
                        </label>
                        <input
                          id="mtn-phone"
                          type="tel"
                          value={momoNumber}
                          onChange={(e) => {
                            setMomoNumber(e.target.value);
                            setErrorMsg("");
                          }}
                          className="h-[46px] w-full max-w-[340px] rounded-[10px] border border-ligne bg-fond px-4 text-[14px] text-encre focus:border-encre focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {/* Moov Money */}
                  <div
                    className={`rounded-[16px] bg-blanc p-[18px] transition-colors ${
                      paymentId === "moov"
                        ? "border-[1.5px] border-encre"
                        : "border border-ligne hover:border-encre"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectPayment("moov")}
                      className="flex w-full items-center gap-[14px] text-left"
                    >
                      <span
                        className={`h-[20px] w-[20px] shrink-0 rounded-full bg-blanc ${
                          paymentId === "moov"
                            ? "border-[6px] border-encre"
                            : "border-[1.5px] border-ligne"
                        }`}
                      />
                      <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                        <PhoneIcon size={18} />
                      </span>
                      <span className="text-[14px] font-semibold leading-[21px] text-encre">
                        Moov Money
                      </span>
                    </button>

                    {paymentId === "moov" && (
                      <div className="mt-4 pl-[34px]">
                        <label
                          htmlFor="moov-phone"
                          className="mb-1.5 block text-[12px] font-semibold text-encre"
                        >
                          Numéro Moov Money
                        </label>
                        <input
                          id="moov-phone"
                          type="tel"
                          value={momoNumber}
                          onChange={(e) => {
                            setMomoNumber(e.target.value);
                            setErrorMsg("");
                          }}
                          className="h-[46px] w-full max-w-[340px] rounded-[10px] border border-ligne bg-fond px-4 text-[14px] text-encre focus:border-encre focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {/* Carte bancaire */}
                  <div
                    className={`rounded-[16px] bg-blanc p-[18px] transition-colors ${
                      paymentId === "card"
                        ? "border-[1.5px] border-encre"
                        : "border border-ligne hover:border-encre"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectPayment("card")}
                      className="flex w-full items-center gap-[14px] text-left"
                    >
                      <span
                        className={`h-[20px] w-[20px] shrink-0 rounded-full bg-blanc ${
                          paymentId === "card"
                            ? "border-[6px] border-encre"
                            : "border-[1.5px] border-ligne"
                        }`}
                      />
                      <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                        <CreditCardIcon size={18} />
                      </span>
                      <span className="flex flex-col gap-[2px]">
                        <span className="text-[14px] font-semibold leading-[21px] text-encre">
                          Carte bancaire
                        </span>
                        <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                          Visa, Mastercard · via FedaPay ou KkiaPay
                        </span>
                      </span>
                    </button>

                    {paymentId === "card" && (
                      <div className="mt-4 flex flex-wrap gap-2 pl-[34px]">
                        {(["fedapay", "kkiapay"] as const).map((gw) => (
                          <button
                            key={gw}
                            type="button"
                            onClick={() => setCardGateway(gw)}
                            className={`rounded-[10px] px-4 py-2 text-[13px] font-semibold transition-colors ${
                              cardGateway === gw
                                ? "bg-encre text-blanc"
                                : "border border-ligne bg-fond text-encre hover:border-encre"
                            }`}
                          >
                            {gw === "fedapay" ? "FedaPay" : "KkiaPay"}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* AS Pay */}
                  <div
                    className={`rounded-[16px] bg-blanc p-[18px] transition-colors ${
                      paymentId === "as-pay"
                        ? "border-[1.5px] border-encre"
                        : "border border-ligne hover:border-encre"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectPayment("as-pay")}
                      className="flex w-full items-center justify-between gap-[14px] text-left"
                    >
                      <div className="flex items-center gap-[14px]">
                        <span
                          className={`h-[20px] w-[20px] shrink-0 rounded-full bg-blanc ${
                            paymentId === "as-pay"
                              ? "border-[6px] border-encre"
                              : "border-[1.5px] border-ligne"
                          }`}
                        />
                        <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                          <WalletIcon size={18} />
                        </span>
                        <span className="flex flex-col gap-[2px]">
                          <span className="text-[14px] font-semibold leading-[21px] text-encre">
                            AS Pay · payer en plusieurs fois
                          </span>
                          <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                            3, 6 ou 12 mois avec notre banque partenaire · dès{" "}
                            {monthly12} / mois
                          </span>
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#E6EDFC] px-[12px] py-[5px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
                        Sans frais en 3 fois
                      </span>
                    </button>

                    {paymentId === "as-pay" && (
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pl-[34px]">
                        <div className="inline-flex items-center gap-[4px] rounded-[10px] bg-surface p-[4px]">
                          {([3, 6, 12] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setAsPayMonths(m)}
                              className={`rounded-[8px] px-[14px] py-[6px] text-[13px] transition-colors ${
                                asPayMonths === m
                                  ? "bg-blanc font-semibold text-encre"
                                  : "font-normal text-encre-70 hover:text-encre"
                              }`}
                            >
                              {m} mois
                            </button>
                          ))}
                        </div>
                        <span className="text-[14px] font-semibold text-encre">
                          {selectedAsPayMonthly} / mois pendant {asPayMonths}{" "}
                          mois
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Upsell Assuk Assur */}
                <div className="mt-2 flex items-center justify-between gap-[14px] rounded-[16px] bg-[#E6EDFC] p-[18px]">
                  <div className="flex items-center gap-[14px]">
                    <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-[#3D6FE0]">
                      <ShieldCheckIcon size={18} />
                    </span>
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[14px] font-semibold leading-[21px] text-encre">
                        Protégez vos achats avec Assuk Assur
                      </span>
                      <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                        Casse, vol et surtension couverts dès 4.000 XOF / mois,
                        sans engagement.
                      </span>
                    </div>
                  </div>

                  <ToggleSwitch
                    checked={assukAssur}
                    ariaLabel="Activer Assuk Assur"
                    onToggle={() => setAssukAssur((prev) => !prev)}
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-[13px] font-semibold text-[#F73030]">
                    {errorMsg}
                  </p>
                )}
              </section>
            </div>

            {/* COLONNE DROITE : Recapitulatif sombre (440px, r:24px, p:28px) */}
            <aside className="shadow-figma-elevated flex flex-col gap-[16px] rounded-[24px] bg-encre p-[28px] text-blanc desktop:sticky desktop:top-[32px]">
              <h2 className="text-[20px] font-semibold leading-[26px] text-blanc">
                Votre commande
              </h2>

              <div className="flex flex-col gap-[16px]">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variant}`}
                    className="flex items-center justify-between gap-[12px]"
                  >
                    <div className="flex min-w-0 items-center gap-[12px]">
                      <div className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[10px] bg-fond">
                        <div className="relative h-[82%] w-[82%]">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="48px"
                            className="object-contain"
                          />
                        </div>
                      </div>
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate text-[14px] font-semibold leading-[21px] text-blanc">
                          {item.name}
                        </span>
                        <span className="text-[12px] font-normal leading-[16.8px] text-blanc/70">
                          × {item.quantity}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 text-[14px] font-semibold leading-[21px] text-blanc">
                      {formatXof(item.priceValue * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <hr className="border-t border-ligne/30" />

              <div className="flex flex-col gap-[12px] text-[14px] leading-[21px]">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span className="font-semibold">
                    {formatXof(totalAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{deliveryLabel}</span>
                  <span className="font-semibold">{deliveryFeeText}</span>
                </div>
                {assukAssur && (
                  <div className="flex justify-between">
                    <span>Assuk Assur Sérénité</span>
                    <span className="font-semibold">4.000 XOF / mois</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-[4px] pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-blanc">
                  Total à payer
                </span>
                <span className="text-[42px] font-light leading-[50px] text-blanc xl:text-[48px] xl:leading-[55.2px]">
                  {formatXof(finalTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handlePay}
                className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre transition-colors duration-150 ease-out hover:bg-surface"
              >
                <LockIcon size={16} />
                <span>Payer {formatXof(finalTotal)}</span>
              </button>

              <div className="flex items-start gap-[8px] text-[12px] leading-[16.8px] text-blanc/60">
                <ShieldCheckIcon size={14} className="mt-0.5 shrink-0" />
                <span>
                  Paiement chiffré · Remboursé sous 14 jours si vous changez
                  d&apos;avis
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE (< 768px) — Frame Figma M · Paiement (67:14059)
         ===================================================================== */}
      <div className="flex flex-col gap-[20px] bg-fond px-[20px] pb-[120px] pt-[20px] md:hidden">
        <Link
          href="/panier"
          className="inline-flex w-fit items-center gap-[8px] text-[14px] font-semibold text-encre"
        >
          <ArrowLeftIcon size={18} />
          <span>Retour au panier</span>
        </Link>

        <h1 className="text-[32px] font-light leading-[35.2px] text-encre">
          Finaliser ma commande
        </h1>

        {/* Adresse */}
        <section className="flex flex-col gap-[10px]">
          <h2 className="text-[16px] font-semibold text-encre">
            1. Adresse de livraison
          </h2>
          <div className="flex flex-col gap-[10px]">
            {(
              [
                {
                  id: "domicile" as const,
                  title: "Domicile",
                  sub: "Haie Vive, Cotonou",
                },
                {
                  id: "bureau" as const,
                  title: "Bureau",
                  sub: "Ganhi, Cotonou",
                },
              ] as const
            ).map((addr) => (
              <button
                key={addr.id}
                type="button"
                onClick={() => setAddressId(addr.id)}
                className={`flex items-center gap-[12px] rounded-[14px] bg-blanc p-[14px] text-left ${
                  addressId === addr.id
                    ? "border-[1.5px] border-encre"
                    : "border border-ligne"
                }`}
              >
                <span
                  className={`h-[18px] w-[18px] shrink-0 rounded-full bg-blanc ${
                    addressId === addr.id
                      ? "border-[5px] border-encre"
                      : "border-[1.5px] border-ligne"
                  }`}
                />
                <div className="flex flex-col">
                  <span className="text-[14px] font-semibold text-encre">
                    {addr.title}
                  </span>
                  <span className="text-[12px] text-encre-70">{addr.sub}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Livraison */}
        <section className="flex flex-col gap-[10px]">
          <h2 className="text-[16px] font-semibold text-encre">
            2. Mode de livraison
          </h2>
          <div className="flex flex-col gap-[10px]">
            {(
              [
                {
                  id: "express" as const,
                  title: "Express à Cotonou",
                  price: "Offerte",
                },
                {
                  id: "standard" as const,
                  title: "Standard Bénin (3-5 j)",
                  price: "2.000 XOF",
                },
                {
                  id: "retrait" as const,
                  title: "Retrait boutique",
                  price: "Gratuit",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDeliveryId(opt.id)}
                className={`flex items-center justify-between gap-[12px] rounded-[14px] bg-blanc p-[14px] text-left ${
                  deliveryId === opt.id
                    ? "border-[1.5px] border-encre"
                    : "border border-ligne"
                }`}
              >
                <span className="text-[14px] font-semibold text-encre">
                  {opt.title}
                </span>
                <span className="text-[13px] font-semibold text-encre-70">
                  {opt.price}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Moyen de paiement */}
        <section className="flex flex-col gap-[10px]">
          <h2 className="text-[16px] font-semibold text-encre">
            3. Moyen de paiement
          </h2>
          <div className="flex flex-col gap-[10px]">
            {(
              [
                { id: "mtn" as const, label: "MTN Mobile Money" },
                { id: "moov" as const, label: "Moov Money" },
                { id: "card" as const, label: "Carte bancaire" },
                { id: "as-pay" as const, label: "AS Pay (3, 6 ou 12 mois)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => selectPayment(opt.id)}
                className={`flex items-center gap-[12px] rounded-[14px] bg-blanc p-[14px] text-left ${
                  paymentId === opt.id
                    ? "border-[1.5px] border-encre"
                    : "border border-ligne"
                }`}
              >
                <span
                  className={`h-[18px] w-[18px] shrink-0 rounded-full bg-blanc ${
                    paymentId === opt.id
                      ? "border-[5px] border-encre"
                      : "border-[1.5px] border-ligne"
                  }`}
                />
                <span className="text-[14px] font-semibold text-encre">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Assuk Assur */}
        <div className="flex items-center justify-between gap-[12px] rounded-[16px] bg-[#E6EDFC] p-[16px]">
          <div className="flex flex-col gap-[2px]">
            <span className="text-[14px] font-semibold text-encre">
              Assuk Assur
            </span>
            <span className="text-[12px] text-encre-70">
              Casse, vol et surtension dès 4.000 XOF / mois
            </span>
          </div>
          <ToggleSwitch
            checked={assukAssur}
            ariaLabel="Activer Assuk Assur"
            onToggle={() => setAssukAssur((prev) => !prev)}
          />
        </div>

        {errorMsg && (
          <p role="alert" className="text-[13px] font-semibold text-[#F73030]">
            {errorMsg}
          </p>
        )}
      </div>

      {/* Barre de paiement fixe Mobile (< 768px) — Figma M · Paiement */}
      <div className="bg-figma-fade-bottom shadow-figma-bar-top fixed inset-x-0 bottom-0 z-40 flex h-[90px] items-center justify-between gap-[12px] border-t border-[#E9E9E9] px-[20px] pb-[22px] pt-[14px] backdrop-blur-md md:hidden">
        <div className="flex flex-col">
          <span className="text-[11px] text-encre-70">Total</span>
          <span className="text-[16px] font-semibold text-encre">
            {formatXof(finalTotal)}
          </span>
        </div>
        <button
          type="button"
          onClick={handlePay}
          className="inline-flex h-[44px] items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
        >
          <LockIcon size={15} />
          <span>Payer maintenant</span>
        </button>
      </div>
    </>
  );
}

export function CheckoutClient() {
  return (
    <Suspense fallback={<div className="min-h-[600px] bg-fond" />}>
      <CheckoutClientInner />
    </Suspense>
  );
}
