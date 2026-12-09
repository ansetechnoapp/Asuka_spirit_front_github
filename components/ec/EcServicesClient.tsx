"use client";

import React, { useState } from "react";
import {
  ArrowRightIcon,
  ShieldCheckIcon,
  ToolsIcon,
  WalletIcon,
} from "@/components/Icons";
import { FileEarmarkArrowDownIcon, WifiIcon } from "@/components/ec/EcIcons";

interface ServiceCardItem {
  id: string;
  title: string;
  subtitle: string;
  statusLabel: string;
  statusTone: "success" | "info" | "neutral";
  price: string;
  schedule: string;
  icon: "shield" | "wallet" | "tools" | "wifi";
  cancelled?: boolean;
}

const INITIAL_SERVICES: ServiceCardItem[] = [
  {
    id: "srv-assur",
    title: "Assuk Assur Sérénité",
    subtitle: "FIFA R et AS WATCH 1",
    statusLabel: "Actif",
    statusTone: "success",
    price: "4.000 XOF / mois",
    schedule: "Prochain prélèvement le 1er nov.",
    icon: "shield",
  },
  {
    id: "srv-aspay",
    title: "AS Pay",
    subtitle: "Financement REVO CORP 5 · 6 mois",
    statusLabel: "En cours",
    statusTone: "info",
    price: "80.000 XOF / mois",
    schedule: "Prochaine échéance le 10 nov.",
    icon: "wallet",
  },
  {
    id: "srv-care",
    title: "Docteur Asuka Care",
    subtitle: "Diagnostic illimité + entretien annuel",
    statusLabel: "Actif",
    statusTone: "success",
    price: "1.500 XOF / mois",
    schedule: "Renouvellement le 1er déc.",
    icon: "tools",
  },
  {
    id: "srv-cloud",
    title: "Asuka Cloud 100 Go",
    subtitle: "Sauvegarde automatique de vos fichiers",
    statusLabel: "Résilié",
    statusTone: "neutral",
    price: "1.000 XOF / mois",
    schedule: "Résilié, actif jusqu’au 31 oct.",
    icon: "wifi",
    cancelled: true,
  },
];

const SERVICE_INVOICES = [
  {
    id: "inv-1",
    date: "1 oct. 2026",
    service: "Assuk Assur Sérénité",
    amount: "4.000 XOF",
    status: "Payée",
  },
  {
    id: "inv-2",
    date: "10 oct. 2026",
    service: "AS Pay · échéance 1/6",
    amount: "80.000 XOF",
    status: "Payée",
  },
  {
    id: "inv-3",
    date: "1 oct. 2026",
    service: "Docteur Asuka Care",
    amount: "1.500 XOF",
    status: "Payée",
  },
  {
    id: "inv-4",
    date: "1 sept. 2026",
    service: "Asuka Cloud 100 Go",
    amount: "1.000 XOF",
    status: "Payée",
  },
];

export function EcServicesClient() {
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [notice, setNotice] = useState("");

  function toggleServiceState(id: string) {
    setServices((prev) =>
      prev.map((srv) => {
        if (srv.id !== id) return srv;
        if (srv.cancelled) {
          setNotice(`${srv.title} réactivé avec succès.`);
          return {
            ...srv,
            cancelled: false,
            statusLabel: "Actif",
            statusTone: "success",
            schedule: "Prochain prélèvement le 1er nov.",
          };
        }
        setNotice(`${srv.title} résilié (actif jusqu’à la fin de la période).`);
        return {
          ...srv,
          cancelled: true,
          statusLabel: "Résilié",
          statusTone: "neutral",
          schedule: "Résilié, actif jusqu’à fin de période",
        };
      })
    );
  }

  return (
    <>
      {/* En-tête */}
      <div className="flex flex-col gap-[8px]">
        <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
          Services &amp; abonnements
        </h1>
        <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
          Tous vos services Asuka, leurs échéances et leurs factures, sans
          surprise.
        </p>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* Grille 2x2 Services actifs */}
      <section className="grid grid-cols-1 gap-[20px] md:grid-cols-2">
        {services.map((srv) => (
          <article
            key={srv.id}
            className="flex flex-col gap-[14px] rounded-[20px] bg-blanc p-[22px]"
          >
            <div className="flex items-start justify-between gap-[12px]">
              <div className="flex items-center gap-[12px]">
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  {srv.icon === "shield" && <ShieldCheckIcon size={18} />}
                  {srv.icon === "wallet" && <WalletIcon size={18} />}
                  {srv.icon === "tools" && <ToolsIcon size={18} />}
                  {srv.icon === "wifi" && <WifiIcon size={18} />}
                </span>
                <div className="flex flex-col gap-[2px]">
                  <h2 className="text-[16px] font-semibold leading-[24px] text-encre">
                    {srv.title}
                  </h2>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {srv.subtitle}
                  </span>
                </div>
              </div>

              <span
                className={`inline-flex h-[24px] shrink-0 items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                  srv.statusTone === "success"
                    ? "bg-[#E3F5EA] text-[#1E9E5A]"
                    : srv.statusTone === "info"
                    ? "bg-[#E6EDFC] text-[#3D6FE0]"
                    : "bg-surface text-encre-70"
                }`}
              >
                {srv.statusLabel}
              </span>
            </div>

            <div className="flex flex-col gap-[2px] rounded-[12px] bg-fond p-[14px]">
              <span className="text-[14px] font-semibold leading-[21px] text-encre">
                {srv.price}
              </span>
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                {srv.schedule}
              </span>
            </div>

            <div className="flex items-center gap-[16px] text-[14px] font-semibold leading-[21px]">
              {srv.cancelled ? (
                <button
                  type="button"
                  onClick={() => toggleServiceState(srv.id)}
                  className="text-encre hover:opacity-70"
                >
                  Réactiver
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setNotice(`Gestion de ${srv.title} ouverte.`)
                    }
                    className="text-encre hover:opacity-70"
                  >
                    Gérer
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNotice(`Factures de ${srv.title} affichées ci-dessous.`)
                    }
                    className="text-encre hover:opacity-70"
                  >
                    Factures
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleServiceState(srv.id)}
                    className="text-[#F73030] hover:opacity-70"
                  >
                    Résilier
                  </button>
                </>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* Widget / Facturation associée */}
      <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
            Facturation associée
          </h2>
          <button
            type="button"
            onClick={() =>
              setNotice("Téléchargement groupé des 4 factures PDF lancé.")
            }
            className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
          >
            <span>Télécharger tout</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-fond text-[11px] font-semibold leading-[13.2px] text-encre-70">
                <th className="rounded-l-[10px] px-[16px] py-[10px]">Date</th>
                <th className="px-[16px] py-[10px]">Service</th>
                <th className="px-[16px] py-[10px]">Montant</th>
                <th className="px-[16px] py-[10px]">Statut</th>
                <th className="rounded-r-[10px] px-[16px] py-[10px]">
                  Facture
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ligne/60 text-[14px] leading-[21px]">
              {SERVICE_INVOICES.map((inv) => (
                <tr key={inv.id}>
                  <td className="whitespace-nowrap px-[16px] py-[14px] font-semibold text-encre">
                    {inv.date}
                  </td>
                  <td className="px-[16px] py-[14px] text-encre">
                    {inv.service}
                  </td>
                  <td className="whitespace-nowrap px-[16px] py-[14px] text-encre">
                    {inv.amount}
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <span className="inline-flex h-[24px] items-center rounded-full bg-[#E3F5EA] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#1E9E5A]">
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <button
                      type="button"
                      onClick={() =>
                        setNotice(`Facture PDF « ${inv.service} » téléchargée.`)
                      }
                      className="inline-flex items-center gap-[6px] font-semibold text-encre hover:opacity-70"
                    >
                      <FileEarmarkArrowDownIcon size={14} />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
