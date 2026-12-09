"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import {
  CheckCircleOutlineIcon,
  ExclamationTriangleIcon,
} from "@/components/ec/EcIcons";

const PROTECTIONS = [
  {
    id: "prot-1",
    device: "FIFA R",
    image: "/assets/products/fifa-r.png",
    coverage: "Garantie constructeur 2 ans",
    endDate: "24 oct. 2026",
    status: "Expire dans 12 j",
    statusTone: "danger" as const,
    ctaLabel: "Prolonger",
    ctaPrimary: true,
  },
  {
    id: "prot-2",
    device: "FIFA R",
    image: "/assets/products/fifa-r.png",
    coverage: "Assuk Assur · Casse + vol",
    endDate: "14 mars 2027",
    status: "Active",
    statusTone: "success" as const,
    ctaLabel: "Détails",
    ctaPrimary: false,
  },
  {
    id: "prot-3",
    device: "AS WATCH 1",
    image: "/assets/products/as-watch-1.png",
    coverage: "Assuk Assur · Casse + surtension",
    endDate: "28 sept. 2027",
    status: "Active",
    statusTone: "success" as const,
    ctaLabel: "Détails",
    ctaPrimary: false,
  },
  {
    id: "prot-4",
    device: "SHAKA X4",
    image: "/assets/products/shaka-x4.png",
    coverage: "Garantie constructeur 2 ans",
    endDate: "14 sept. 2027",
    status: "Active",
    statusTone: "success" as const,
    ctaLabel: "Assurer",
    ctaPrimary: false,
  },
];

export function EcAssurancesClient() {
  const [selectedPlan, setSelectedPlan] = useState<"essentiel" | "serenite">(
    "serenite"
  );
  const [notice, setNotice] = useState("");

  return (
    <>
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex max-w-[692px] flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Assurances &amp; garanties
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            Casse, vol, surtension : avec Assuk Assur et SUNU Assurances, votre
            appareil est réparé ou remplacé rapidement.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[12px]">
          <Link
            href="/espace-client/reclamations"
            className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
          >
            <ExclamationTriangleIcon size={16} />
            <span>Déclarer un sinistre</span>
          </Link>
          <button
            type="button"
            onClick={() =>
              setNotice(
                `Formule ${
                  selectedPlan === "serenite" ? "Sérénité" : "Essentiel"
                } prête à être activée sur votre SHAKA X4.`
              )
            }
            className="inline-flex h-[42px] items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
          >
            <ShieldCheckIcon size={16} />
            <span>Assurer un appareil</span>
          </button>
        </div>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* 3 KPIs */}
      <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-3 desktop:gap-[20px]">
        {[
          {
            label: "Appareils assurés",
            value: "02",
            note: "Sur 3 appareils actifs",
            icon: <ShieldCheckIcon size={18} />,
          },
          {
            label: "Garanties actives",
            value: "03",
            note: "Une expire bientôt",
            icon: <CheckCircleOutlineIcon size={18} />,
          },
          {
            label: "Sinistres en cours",
            value: "00",
            note: "Tout va bien",
            icon: <ExclamationTriangleIcon size={18} />,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="flex flex-col gap-[14px] rounded-[20px] bg-blanc p-[24px]"
          >
            <div className="flex items-center gap-[10px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                {kpi.icon}
              </span>
              <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                {kpi.label}
              </span>
            </div>
            <span className="text-[40px] font-light leading-[44px] text-encre">
              {kpi.value}
            </span>
            <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
              {kpi.note}
            </span>
          </div>
        ))}
      </section>

      {/* Widget / Mes protections */}
      <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
        <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
          Mes protections
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-fond text-[11px] font-semibold leading-[13.2px] text-encre-70">
                <th className="rounded-l-[10px] px-[16px] py-[10px]">
                  Appareil
                </th>
                <th className="px-[16px] py-[10px]">Couverture</th>
                <th className="px-[16px] py-[10px]">Fin de couverture</th>
                <th className="px-[16px] py-[10px]">Statut</th>
                <th className="rounded-r-[10px] px-[16px] py-[10px]" />
              </tr>
            </thead>
            <tbody className="divide-y divide-ligne/60 text-[14px] leading-[21px]">
              {PROTECTIONS.map((row) => (
                <tr key={row.id}>
                  <td className="px-[16px] py-[14px]">
                    <div className="flex items-center gap-[10px]">
                      <div className="relative flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-fond">
                        <Image
                          src={row.image}
                          alt={row.device}
                          fill
                          sizes="34px"
                          className="object-contain p-1"
                        />
                      </div>
                      <span className="font-semibold text-encre">
                        {row.device}
                      </span>
                    </div>
                  </td>
                  <td className="px-[16px] py-[14px] text-encre">
                    {row.coverage}
                  </td>
                  <td className="whitespace-nowrap px-[16px] py-[14px] text-encre">
                    {row.endDate}
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <span
                      className={`inline-flex h-[24px] items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                        row.statusTone === "danger"
                          ? "bg-[#FDE8E8] text-[#F73030]"
                          : "bg-[#E3F5EA] text-[#1E9E5A]"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-[16px] py-[14px] text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setNotice(
                          `${row.ctaLabel} demandé pour ${row.device} (${row.coverage}).`
                        )
                      }
                      className={`inline-flex h-[40px] items-center justify-center rounded-[10px] px-[20px] text-[14px] font-semibold leading-[14px] transition-colors ${
                        row.ctaPrimary
                          ? "bg-encre text-blanc hover:bg-bouton-survol"
                          : "border border-encre bg-blanc text-encre hover:bg-surface"
                      }`}
                    >
                      {row.ctaLabel}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Grille 2 colonnes : Formules | Déclarer un sinistre en 3 étapes */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-2">
        {/* Choisir une formule Assuka Assur */}
        <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
          <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
            Choisir une formule Assuka Assur
          </h2>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            {/* Essentiel */}
            <button
              type="button"
              onClick={() => setSelectedPlan("essentiel")}
              className={`flex flex-col items-start gap-[12px] rounded-[16px] p-[20px] text-left transition-colors ${
                selectedPlan === "essentiel"
                  ? "border border-encre bg-fond"
                  : "border border-ligne bg-blanc hover:border-encre"
              }`}
            >
              <span className="text-[20px] font-semibold leading-[26px] text-encre">
                Essentiel
              </span>
              <span className="text-[16px] font-semibold leading-[24px] text-encre">
                2.500 XOF / mois
              </span>
              <ul className="mt-1 flex flex-col gap-[10px] text-[14px] leading-[21px] text-encre">
                <li className="flex items-center gap-[8px]">
                  <CheckIcon size={14} className="shrink-0" />
                  <span>Casse accidentelle</span>
                </li>
                <li className="flex items-center gap-[8px]">
                  <CheckIcon size={14} className="shrink-0" />
                  <span>Réparation sous 72 h</span>
                </li>
              </ul>
            </button>

            {/* Sérénité */}
            <button
              type="button"
              onClick={() => setSelectedPlan("serenite")}
              className={`flex flex-col items-start gap-[12px] rounded-[16px] p-[20px] text-left transition-colors ${
                selectedPlan === "serenite"
                  ? "border border-encre bg-fond"
                  : "border border-ligne bg-blanc hover:border-encre"
              }`}
            >
              <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
                La plus choisie
              </span>
              <span className="text-[20px] font-semibold leading-[26px] text-encre">
                Sérénité
              </span>
              <span className="text-[16px] font-semibold leading-[24px] text-encre">
                4.000 XOF / mois
              </span>
              <ul className="mt-1 flex flex-col gap-[10px] text-[14px] leading-[21px] text-encre">
                <li className="flex items-center gap-[8px]">
                  <CheckIcon size={14} className="shrink-0" />
                  <span>Casse + vol</span>
                </li>
                <li className="flex items-center gap-[8px]">
                  <CheckIcon size={14} className="shrink-0" />
                  <span>Surtension</span>
                </li>
                <li className="flex items-center gap-[8px]">
                  <CheckIcon size={14} className="shrink-0" />
                  <span>Appareil de prêt</span>
                </li>
              </ul>
            </button>
          </div>
        </section>

        {/* Déclarer un sinistre en 3 étapes */}
        <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
          <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
            Déclarer un sinistre en 3 étapes
          </h2>

          <div className="flex flex-col gap-[8px]">
            {[
              {
                num: "1",
                title: "Décrivez ce qui s’est passé",
                desc: "Quelques mots et une photo suffisent.",
              },
              {
                num: "2",
                title: "On valide avec SUNU Assurances",
                desc: "Réponse sous 48 h ouvrées.",
              },
              {
                num: "3",
                title: "Réparation ou remplacement",
                desc: "Chez Docteur Asuka, avec un appareil de prêt si besoin.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="flex items-center gap-[14px] py-[10px]"
              >
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-encre text-[14px] font-semibold text-blanc">
                  {step.num}
                </span>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    {step.title}
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {step.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/espace-client/reclamations"
            className="inline-flex h-[42px] w-full items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
          >
            <ArrowRightIcon size={16} />
            <span>Commencer ma déclaration</span>
          </Link>
        </section>
      </div>
    </>
  );
}
