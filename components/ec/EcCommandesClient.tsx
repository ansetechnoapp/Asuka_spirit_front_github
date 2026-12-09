"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CLIENT_ORDERS, type OrderStatus } from "@/data/espace-client";
import {
  ArrowLeftIcon,
  CalendarEventIcon,
  CheckIcon,
  ChevronRightIcon,
  MinusIcon,
  SearchIcon,
  TruckIcon,
} from "@/components/Icons";
import { FileEarmarkArrowDownIcon } from "@/components/ec/EcIcons";

type OrderTab = "toutes" | "en-cours" | "livrees" | "annulees";

const DELIVERY_STEPS = [
  { title: "Commande confirmée", date: "10 oct. · 14 h 02", done: true },
  { title: "Préparée", date: "11 oct. · 09 h 30", done: true },
  { title: "Expédiée", date: "11 oct. · 16 h 15", done: true },
  { title: "En livraison", date: "Demain, 9 h à 12 h", done: false },
  { title: "Livrée", date: "Bientôt chez vous", done: false },
];

function statusBadgeStyle(status: OrderStatus): string {
  switch (status) {
    case "en-route":
      return "bg-[#E6EDFC] text-[#3D6FE0]";
    case "en-preparation":
      return "bg-[#FCF1DC] text-[#E89A12]";
    case "livree":
      return "bg-[#E3F5EA] text-[#1E9E5A]";
    case "annulee":
      return "bg-surface text-encre-70";
  }
}

export function EcCommandesClient() {
  const [activeTab, setActiveTab] = useState<OrderTab>("toutes");
  const [search, setSearch] = useState("");
  const [exportNote, setExportNote] = useState("");

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CLIENT_ORDERS.filter((o) => {
      if (
        activeTab === "en-cours" &&
        o.status !== "en-route" &&
        o.status !== "en-preparation"
      ) {
        return false;
      }
      if (activeTab === "livrees" && o.status !== "livree") return false;
      if (activeTab === "annulees" && o.status !== "annulee") return false;
      if (
        q &&
        !o.id.toLowerCase().includes(q) &&
        !o.productName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeTab, search]);

  return (
    <>
      {/* En-tête Desktop */}
      <div className="hidden items-end justify-between gap-[24px] desktop:flex">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Mes commandes
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-encre-70">
            Tout votre historique d’achats, vos factures et vos livraisons au
            même endroit.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setExportNote("Export CSV de vos commandes 2026 prêt.")
          }
          className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
        >
          <FileEarmarkArrowDownIcon size={16} />
          <span>Exporter</span>
        </button>
      </div>

      {/* En-tête Mobile & Tablette */}
      <div className="flex items-center gap-[10px] desktop:hidden">
        <Link
          href="/espace-client"
          aria-label="Retour accueil espace client"
          className="text-encre"
        >
          <ArrowLeftIcon size={20} />
        </Link>
        <h1 className="text-[32px] font-light leading-[35.2px] text-encre">
          Mes commandes
        </h1>
      </div>

      {exportNote && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {exportNote}
        </p>
      )}

      {/* Filtres + Recherche */}
      <div className="flex flex-col gap-[12px] desktop:flex-row desktop:items-center desktop:justify-between">
        <div className="inline-flex w-full items-center gap-[4px] overflow-x-auto rounded-[12px] bg-surface p-[4px] desktop:w-auto">
          {(
            [
              { id: "toutes", desktopLabel: "Toutes (8)", mobileLabel: "Toutes" },
              {
                id: "en-cours",
                desktopLabel: "En cours (2)",
                mobileLabel: "En cours",
              },
              {
                id: "livrees",
                desktopLabel: "Livrées (5)",
                mobileLabel: "Livrées",
              },
              {
                id: "annulees",
                desktopLabel: "Annulées (1)",
                mobileLabel: "Annulées",
              },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 whitespace-nowrap rounded-[8px] px-[14px] py-[8px] text-[14px] leading-[21px] transition-colors desktop:flex-initial desktop:px-[16px] ${
                  active
                    ? "bg-blanc font-semibold text-encre"
                    : "font-normal text-encre-70 hover:text-encre"
                }`}
              >
                <span className="hidden desktop:inline">{tab.desktopLabel}</span>
                <span className="desktop:hidden">{tab.mobileLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-[12px] desktop:flex">
          <div className="flex h-[44px] w-[300px] items-center gap-[10px] rounded-full border border-ligne bg-blanc px-[16px]">
            <SearchIcon size={16} className="shrink-0 text-gris" />
            <label htmlFor="ec-orders-search" className="sr-only">
              N° de commande ou produit
            </label>
            <input
              id="ec-orders-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="N° de commande ou produit"
              className="w-full bg-transparent text-[14px] text-encre placeholder:text-gris focus:outline-none"
            />
          </div>

          <button
            type="button"
            className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre"
          >
            <CalendarEventIcon size={16} />
            <span>2026</span>
          </button>
        </div>
      </div>

      {/* Commande en cours — Desktop (blanche + 5 étapes horizontales) */}
      <section className="hidden flex-col gap-[24px] rounded-[20px] bg-blanc p-[24px] desktop:flex">
        <div className="flex items-center justify-between gap-[16px]">
          <div className="flex items-center gap-[16px]">
            <div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[16px] bg-fond">
              <div className="relative h-[58px] w-[58px]">
                <Image
                  src="/assets/products/revo-corp-5.png"
                  alt="REVO CORP 5"
                  fill
                  sizes="58px"
                  className="object-contain"
                />
              </div>
            </div>
            <div className="flex flex-col gap-[4px]">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Commande AS-2026-1048
              </h2>
              <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                REVO CORP 5 · Passée le 10 oct. 2026 · Payée avec AS Pay
              </p>
            </div>
          </div>

          <div className="flex items-center gap-[16px]">
            <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
              En route
            </span>
            <Link
              href="/suivi"
              className="inline-flex h-[42px] items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
            >
              <TruckIcon size={16} />
              <span>Suivre ma livraison</span>
            </Link>
          </div>
        </div>

        {/* 5 étapes horizontales */}
        <div className="grid grid-cols-5">
          {DELIVERY_STEPS.map((step, idx) => {
            const isLast = idx === DELIVERY_STEPS.length - 1;
            const nextDone = !isLast && DELIVERY_STEPS[idx + 1].done;
            return (
              <div key={step.title} className="flex flex-col gap-[10px]">
                <div className="flex items-center">
                  <span
                    className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full ${
                      step.done
                        ? "bg-encre text-blanc"
                        : "bg-surface text-gris"
                    }`}
                  >
                    {step.done ? <CheckIcon size={14} /> : <MinusIcon size={12} />}
                  </span>
                  {!isLast && (
                    <span
                      className={`h-[3px] flex-1 ${
                        step.done && nextDone ? "bg-encre" : "bg-ligne"
                      }`}
                    />
                  )}
                </div>
                <div className="flex flex-col gap-[2px] pr-2">
                  <span
                    className={`text-[14px] font-semibold leading-[21px] ${
                      step.done ? "text-encre" : "text-encre-70"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {step.date}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Commande en cours — Mobile & Tablette (carte sombre, Figma 67:13775) */}
      <section className="flex flex-col gap-[14px] rounded-[20px] bg-encre p-[18px] text-blanc desktop:hidden">
        <div className="flex items-center gap-[12px]">
          <div className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
            <div className="relative h-[44px] w-[44px]">
              <Image
                src="/assets/products/revo-corp-5.png"
                alt="REVO CORP 5"
                fill
                sizes="44px"
                className="object-contain"
              />
            </div>
          </div>
          <div className="flex flex-col gap-[2px]">
            <span className="text-[16px] font-semibold leading-[24px] text-blanc">
              REVO CORP 5
            </span>
            <span className="text-[12px] font-normal leading-[16.8px] text-blanc/80">
              Arrive demain, 9 h à 12 h
            </span>
          </div>
        </div>
        <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-blanc/15">
          <div className="h-full w-[74%] rounded-[3px] bg-[#1E9E5A]" />
        </div>
        <Link
          href="/suivi"
          className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre"
        >
          <TruckIcon size={16} />
          <span>Suivre ma livraison</span>
        </Link>
      </section>

      {/* Widget / Historique */}
      <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
        <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
          Historique
        </h2>

        {/* Tableau Desktop */}
        <div className="hidden overflow-x-auto desktop:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="rounded-[10px] bg-fond text-[11px] font-semibold leading-[13.2px] text-encre-70">
                <th className="rounded-l-[10px] px-[16px] py-[10px]">
                  Commande
                </th>
                <th className="px-[16px] py-[10px]">Date</th>
                <th className="px-[16px] py-[10px]">Produits</th>
                <th className="px-[16px] py-[10px]">Montant</th>
                <th className="px-[16px] py-[10px]">Statut</th>
                <th className="px-[16px] py-[10px]">Facture</th>
                <th className="rounded-r-[10px] px-[16px] py-[10px]" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ligne/60 text-[14px] leading-[21px]">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-fond/50">
                  <td className="px-[16px] py-[14px] font-semibold text-encre">
                    {order.id}
                  </td>
                  <td className="px-[16px] py-[14px] text-encre">
                    {order.date}
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <Link
                      href={`/boutique/${order.productSlug}`}
                      className="inline-flex items-center gap-[10px] hover:opacity-75"
                    >
                      <span className="relative flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[8px] bg-fond">
                        <Image
                          src={order.productImage}
                          alt={order.productName}
                          fill
                          sizes="32px"
                          className="object-contain p-1"
                        />
                      </span>
                      <span className="text-encre">{order.productName}</span>
                    </Link>
                  </td>
                  <td className="px-[16px] py-[14px] text-encre">
                    {order.amountFormatted}
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <span
                      className={`inline-flex h-[24px] items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${statusBadgeStyle(
                        order.status
                      )}`}
                    >
                      {order.statusLabel}
                    </span>
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <button
                      type="button"
                      onClick={() =>
                        setExportNote(`Facture ${order.id}.pdf téléchargée.`)
                      }
                      className="inline-flex items-center gap-[6px] font-semibold text-encre hover:opacity-70"
                    >
                      <FileEarmarkArrowDownIcon size={14} />
                      <span>Facture</span>
                    </button>
                  </td>
                  <td className="px-[16px] py-[14px] text-right">
                    <Link
                      href="/suivi"
                      aria-label={`Détail ${order.id}`}
                      className="inline-flex text-encre-70 hover:text-encre"
                    >
                      <ChevronRightIcon size={16} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Liste Mobile & Tablette */}
        <div className="flex flex-col divide-y divide-ligne/60 desktop:hidden">
          {filteredOrders.map((order) => (
            <Link
              key={order.id}
              href="/suivi"
              className="flex items-center justify-between gap-3 py-[12px]"
            >
              <div className="flex min-w-0 items-center gap-[12px]">
                <div className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
                  <Image
                    src={order.productImage}
                    alt={order.productName}
                    fill
                    sizes="44px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-[14px] font-semibold text-encre">
                    {order.productName}
                  </span>
                  <span className="text-[12px] text-encre-70">
                    {order.id} · {order.date}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-[14px] font-semibold text-encre">
                  {order.amountFormatted}
                </span>
                <span
                  className={`inline-flex h-[22px] items-center rounded-full px-[10px] text-[11px] font-semibold ${statusBadgeStyle(
                    order.status
                  )}`}
                >
                  {order.statusLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination Desktop */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <span className="text-[14px] font-normal text-encre-70">
            {filteredOrders.length} commandes affichées sur 8
          </span>
          <div className="flex items-center gap-[8px]">
            <button
              type="button"
              disabled
              className="inline-flex h-[42px] items-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre opacity-50"
            >
              Précédent
            </button>
            <button
              type="button"
              className="inline-flex h-[40px] items-center rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
            >
              Suivant
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
