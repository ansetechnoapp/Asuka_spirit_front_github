"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { FIGMA_GRADIENTS } from "@/data/figma-assets";
import {
  ArrowRightIcon,
  CreditCardIcon,
  LockIcon,
  PhoneIcon,
  PlusIcon,
  WalletIcon,
} from "@/components/Icons";

type TxTab = "Tout" | "Achats" | "AS Pay" | "Remboursements";
type DefaultMethodId = "mtn" | "moov" | "visa";

interface Transaction {
  id: string;
  date: string;
  label: string;
  method: string;
  amount: string;
  positive?: boolean;
  status: string;
  statusTone: "success" | "warning" | "info";
  category: Exclude<TxTab, "Tout">;
}

const TRANSACTIONS: Transaction[] = [
  {
    id: "tx-1",
    date: "10 oct. 2026",
    label: "REVO CORP 5 · apport AS Pay",
    method: "MTN MoMo",
    amount: "-100.000 XOF",
    status: "Payé",
    statusTone: "success",
    category: "AS Pay",
  },
  {
    id: "tx-2",
    date: "5 oct. 2026",
    label: "Échéance AS Pay 2/3",
    method: "MTN MoMo",
    amount: "-45.000 XOF",
    status: "Payé",
    statusTone: "success",
    category: "AS Pay",
  },
  {
    id: "tx-3",
    date: "3 oct. 2026",
    label: "AS WATCH 1",
    method: "Carte Visa",
    amount: "-70.000 XOF",
    status: "En attente",
    statusTone: "warning",
    category: "Achats",
  },
  {
    id: "tx-4",
    date: "20 sept. 2026",
    label: "Remboursement double prélèvement",
    method: "MTN MoMo",
    amount: "+45.000 XOF",
    positive: true,
    status: "Remboursé",
    statusTone: "info",
    category: "Remboursements",
  },
  {
    id: "tx-5",
    date: "14 sept. 2026",
    label: "SHAKA X4",
    method: "Moov Money",
    amount: "-200.000 XOF",
    status: "Payé",
    statusTone: "success",
    category: "Achats",
  },
];

export function EcPaiementsClient() {
  const [activeTab, setActiveTab] = useState<TxTab>("Tout");
  const [defaultMethod, setDefaultMethod] = useState<DefaultMethodId>("mtn");
  const [notice, setNotice] = useState("");

  const filteredTx = useMemo(
    () =>
      activeTab === "Tout"
        ? TRANSACTIONS
        : TRANSACTIONS.filter((t) => t.category === activeTab),
    [activeTab]
  );

  return (
    <>
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Moyens de paiement
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            Payez comme vous voulez : Mobile Money, carte ou en plusieurs fois
            avec AS Pay.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setNotice(
              "Ajout d’un nouveau moyen de paiement sécurisé (Mobile Money ou Carte) bientôt disponible."
            )
          }
          className="inline-flex h-[42px] w-fit items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
        >
          <PlusIcon size={16} />
          <span>Ajouter un moyen de paiement</span>
        </button>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* 3 Cartes Moyens enregistrés — Dégradés exacts Figma (66:8787, 66:8796, 66:8803) */}
      <section
        aria-label="Moyens de paiement enregistrés"
        className="grid grid-cols-1 gap-[16px] md:grid-cols-3 desktop:gap-[20px]"
      >
        {/* MTN Mobile Money (linear-gradient 45deg #2B2B2B -> #111111) */}
        <div className="bg-figma-dark-45 shadow-figma-kpi flex min-h-[180px] flex-col justify-between gap-[24px] rounded-[20px] p-[24px] text-blanc">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-[10px]">
              <PhoneIcon size={22} />
              <span className="text-[16px] font-semibold leading-[24px]">
                MTN Mobile Money
              </span>
            </div>
            {defaultMethod === "mtn" && (
              <span className="inline-flex h-[22px] items-center rounded-full bg-blanc px-[10px] text-[12px] font-semibold leading-[14.4px] text-encre">
                Par défaut
              </span>
            )}
          </div>
          <span className="text-[22px] font-normal leading-[31.2px] xl:text-[24px]">
            +229 01 97 •• •• 12
          </span>
          <span className="text-[14px] font-normal leading-[21px] text-blanc/90">
            Kofi Mensah
          </span>
        </div>

        {/* Moov Money — Dégradé Lilas orangé Figma (66:8796) */}
        <div className="shadow-figma-kpi relative flex min-h-[180px] flex-col justify-between gap-[24px] overflow-hidden rounded-[20px] p-[24px] text-blanc">
          <Image
            src={FIGMA_GRADIENTS.lilasOrange}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 371px"
            className="pointer-events-none object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#121212]/20"
          />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-[10px]">
              <PhoneIcon size={22} />
              <span className="text-[16px] font-semibold leading-[24px]">
                Moov Money
              </span>
            </div>
            {defaultMethod === "moov" && (
              <span className="inline-flex h-[22px] items-center rounded-full bg-blanc px-[10px] text-[12px] font-semibold leading-[14.4px] text-encre">
                Par défaut
              </span>
            )}
          </div>
          <span className="relative z-10 text-[22px] font-normal leading-[31.2px] xl:text-[24px]">
            +229 01 66 •• •• 03
          </span>
          <span className="relative z-10 text-[14px] font-normal leading-[21px] text-blanc/95">
            Kofi Mensah
          </span>
        </div>

        {/* Carte Visa — Dégradé Aurore Figma (66:8803) */}
        <div className="shadow-figma-kpi relative flex min-h-[180px] flex-col justify-between gap-[24px] overflow-hidden rounded-[20px] p-[24px] text-encre">
          <Image
            src={FIGMA_GRADIENTS.aurore}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 371px"
            className="pointer-events-none object-cover"
          />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-[10px]">
              <CreditCardIcon size={22} />
              <span className="text-[16px] font-semibold leading-[24px]">
                Carte Visa
              </span>
            </div>
            {defaultMethod === "visa" && (
              <span className="inline-flex h-[22px] items-center rounded-full bg-encre px-[10px] text-[12px] font-semibold leading-[14.4px] text-blanc">
                Par défaut
              </span>
            )}
          </div>
          <span className="relative z-10 text-[22px] font-normal leading-[31.2px] xl:text-[24px]">
            •••• •••• •••• 4821
          </span>
          <span className="relative z-10 text-[14px] font-normal leading-[21px] text-encre/85">
            Expire 08/28
          </span>
        </div>
      </section>

      {/* Grille 2 colonnes : Historique (flex-1) | AS Pay + Moyen par défaut (400px) */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[minmax(0,1fr)_400px]">
        {/* Historique des transactions */}
        <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Historique des transactions
            </h2>
            <button
              type="button"
              onClick={() => setNotice("Historique des transactions exporté.")}
              className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
            >
              <span>Exporter</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>

          {/* Segments */}
          <div className="inline-flex w-full items-center gap-[4px] overflow-x-auto rounded-[12px] bg-surface p-[4px] sm:w-fit">
            {(["Tout", "Achats", "AS Pay", "Remboursements"] as const).map(
              (tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                      active
                        ? "bg-blanc font-semibold text-encre"
                        : "font-normal text-encre-70 hover:text-encre"
                    }`}
                  >
                    {tab}
                  </button>
                );
              }
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-fond text-[11px] font-semibold leading-[13.2px] text-encre-70">
                  <th className="rounded-l-[10px] px-[14px] py-[10px]">Date</th>
                  <th className="px-[14px] py-[10px]">Libellé</th>
                  <th className="px-[14px] py-[10px]">Moyen</th>
                  <th className="px-[14px] py-[10px]">Montant</th>
                  <th className="rounded-r-[10px] px-[14px] py-[10px]">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ligne/60 text-[14px] leading-[21px]">
                {filteredTx.map((tx) => (
                  <tr key={tx.id}>
                    <td className="whitespace-nowrap px-[14px] py-[14px] font-semibold text-encre">
                      {tx.date}
                    </td>
                    <td className="px-[14px] py-[14px] text-encre">
                      {tx.label}
                    </td>
                    <td className="whitespace-nowrap px-[14px] py-[14px] text-encre">
                      {tx.method}
                    </td>
                    <td
                      className={`whitespace-nowrap px-[14px] py-[14px] font-semibold ${
                        tx.positive ? "text-[#1E9E5A]" : "text-encre"
                      }`}
                    >
                      {tx.amount}
                    </td>
                    <td className="px-[14px] py-[14px]">
                      <span
                        className={`inline-flex h-[24px] items-center whitespace-nowrap rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                          tx.statusTone === "success"
                            ? "bg-[#E3F5EA] text-[#1E9E5A]"
                            : tx.statusTone === "warning"
                              ? "bg-[#FCF1DC] text-[#E89A12]"
                              : "bg-[#E6EDFC] text-[#3D6FE0]"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Colonne droite (400px) */}
        <aside className="flex flex-col gap-[24px]">
          {/* Widget / Mon financement AS Pay */}
          <section className="flex flex-col gap-[16px] rounded-[20px] bg-encre p-[24px] text-blanc">
            <div className="flex items-center gap-[10px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-encre">
                <WalletIcon size={18} />
              </span>
              <h2 className="text-[20px] font-semibold leading-[26px] text-blanc">
                Mon financement AS Pay
              </h2>
            </div>

            <div className="flex flex-col gap-[4px]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blanc/80">
                Reste à payer
              </span>
              <span className="text-[44px] font-light leading-[52px] text-blanc desktop:text-[48px] desktop:leading-[55.2px]">
                400.000 XOF
              </span>
            </div>

            <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-blanc/15">
              <div className="h-full w-[19%] rounded-[3px] bg-[#1E9E5A]" />
            </div>

            <p className="text-[14px] font-normal leading-[21px] text-blanc/90">
              1 échéance sur 6 réglée pour la REVO CORP 5 · prochaine le 10 nov.
              : 80.000 XOF
            </p>

            <button
              type="button"
              onClick={() =>
                setNotice(
                  "Redirection vers le paiement anticipé d’une échéance AS Pay (80.000 XOF)."
                )
              }
              className="inline-flex h-[42px] w-full items-center justify-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
            >
              Payer une échéance en avance
            </button>
          </section>

          {/* Widget / Moyen par défaut */}
          <section className="flex flex-col gap-[16px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Moyen par défaut
            </h2>

            <div className="flex flex-col gap-[12px]">
              {(
                [
                  {
                    id: "mtn",
                    title: "MTN Mobile Money",
                    detail: "+229 01 97 •• •• 12",
                  },
                  {
                    id: "moov",
                    title: "Moov Money",
                    detail: "+229 01 66 •• •• 03",
                  },
                  { id: "visa", title: "Carte Visa", detail: "•••• 4821" },
                ] as const
              ).map((opt) => {
                const active = defaultMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDefaultMethod(opt.id)}
                    className={`flex items-center gap-[12px] rounded-[12px] p-[14px] text-left transition-colors ${
                      active
                        ? "border border-encre"
                        : "border border-ligne hover:border-encre"
                    }`}
                  >
                    <span
                      className={`h-[18px] w-[18px] shrink-0 rounded-full bg-blanc ${
                        active
                          ? "border-[5px] border-encre"
                          : "border-[1.5px] border-ligne"
                      }`}
                    />
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[14px] font-semibold leading-[21px] text-encre">
                        {opt.title}
                      </span>
                      <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                        {opt.detail}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-start gap-[10px] rounded-[12px] bg-fond p-[14px]">
              <LockIcon size={16} className="mt-0.5 shrink-0 text-encre" />
              <p className="text-[12px] font-normal leading-[16.8px] text-encre-80">
                Vos données de paiement sont chiffrées et ne sont jamais
                stockées en clair.
              </p>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
