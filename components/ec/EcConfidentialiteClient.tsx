"use client";

import React, { useState } from "react";
import { ToggleSwitch } from "@/components/ToggleSwitch";
import {
  ClockHistoryIcon,
  CreditCardIcon,
  GeoPinIcon,
  PersonIcon,
  TrashIcon,
} from "@/components/Icons";
import {
  BagCheckIcon,
  DownloadIcon,
  ExclamationTriangleIcon,
  SlidersIcon,
} from "@/components/ec/EcIcons";

interface PrivacyToggle {
  id: string;
  title: string;
  desc: string;
  enabled: boolean;
}

const INITIAL_TOGGLES: PrivacyToggle[] = [
  {
    id: "reco",
    title: "Recommandations personnalisées",
    desc: "On s’appuie sur vos achats pour vous suggérer des accessoires utiles.",
    enabled: true,
  },
  {
    id: "stats",
    title: "Statistiques d’usage anonymes",
    desc: "Nous aide à améliorer les appareils, sans jamais vous identifier.",
    enabled: true,
  },
  {
    id: "ads",
    title: "Publicité ciblée",
    desc: "Offres Asuka affichées sur d’autres sites et réseaux.",
    enabled: false,
  },
  {
    id: "resellers",
    title: "Profil visible des revendeurs",
    desc: "Permet à nos partenaires agréés de retrouver vos garanties.",
    enabled: false,
  },
];

export function EcConfidentialiteClient() {
  const [toggles, setToggles] = useState<PrivacyToggle[]>(INITIAL_TOGGLES);
  const [exportFormat, setExportFormat] = useState<"pdf" | "json">("pdf");
  const [lastExportDate, setLastExportDate] = useState("3 juin 2026");
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [cookieAnalytics, setCookieAnalytics] = useState(true);
  const [cookieMarketing, setCookieMarketing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [notice, setNotice] = useState("");

  function toggleSetting(id: string) {
    setToggles((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  }

  function handleRequestExport() {
    const label = exportFormat === "pdf" ? "PDF lisible" : "JSON (technique)";
    setLastExportDate("Aujourd’hui (en préparation)");
    setNotice(
      `Votre export ${label} a été demandé. Vous le recevrez par e-mail sous 24 h.`
    );
  }

  return (
    <>
      {/* En-tête de page */}
      <div className="flex flex-col gap-[8px]">
        <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
          Confidentialité &amp; données
        </h1>
        <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
          Vos données vous appartiennent. Ici, vous décidez de ce qu’on en fait,
          et vous pouvez tout récupérer à tout moment.
        </p>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* Grille 2 colonnes */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-2">
        {/* Colonne gauche */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Paramètres de confidentialité */}
          <section className="flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="mb-1 text-[20px] font-semibold leading-[26px] text-encre">
              Paramètres de confidentialité
            </h2>

            <div className="flex flex-col divide-y divide-ligne/70">
              {toggles.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-[14px] py-[12px]"
                >
                  <div className="flex flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {item.title}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {item.desc}
                    </span>
                  </div>
                  <ToggleSwitch
                    checked={item.enabled}
                    ariaLabel={item.title}
                    onToggle={() => toggleSetting(item.id)}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Widget / Ce que nous conservons */}
          <section className="flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="mb-1 text-[20px] font-semibold leading-[26px] text-encre">
              Ce que nous conservons
            </h2>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              {[
                {
                  title: "Identité et coordonnées",
                  desc: "Pour vous livrer et vous joindre",
                  icon: <PersonIcon size={18} />,
                },
                {
                  title: "Historique d’achats",
                  desc: "Pour vos garanties et factures (10 ans, obligation légale)",
                  icon: <BagCheckIcon size={18} />,
                },
                {
                  title: "Positions des appareils",
                  desc: "Seulement si le suivi est activé, effacées après 30 jours",
                  icon: <GeoPinIcon size={18} />,
                },
                {
                  title: "Moyens de paiement",
                  desc: "Chiffrés, gérés par nos partenaires FedaPay et KkiaPay",
                  icon: <CreditCardIcon size={18} />,
                },
              ].map((row) => (
                <div
                  key={row.title}
                  className="flex items-center gap-[14px] py-[12px]"
                >
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                    {row.icon}
                  </span>
                  <div className="flex flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {row.title}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {row.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Colonne droite */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Exporter mes données */}
          <section className="flex flex-col items-start gap-[20px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Exporter mes données
            </h2>
            <p className="text-[14px] font-normal leading-[21px] text-encre-70">
              Recevez une copie complète de vos informations, commandes et
              historiques par e-mail sous 24 h.
            </p>

            <div className="inline-flex items-center gap-[4px] rounded-[12px] bg-surface p-[4px]">
              <button
                type="button"
                onClick={() => setExportFormat("pdf")}
                className={`rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                  exportFormat === "pdf"
                    ? "bg-blanc font-semibold text-encre"
                    : "font-normal text-encre-70 hover:text-encre"
                }`}
              >
                PDF lisible
              </button>
              <button
                type="button"
                onClick={() => setExportFormat("json")}
                className={`rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                  exportFormat === "json"
                    ? "bg-blanc font-semibold text-encre"
                    : "font-normal text-encre-70 hover:text-encre"
                }`}
              >
                JSON (technique)
              </button>
            </div>

            <button
              type="button"
              onClick={handleRequestExport}
              className="inline-flex h-[42px] items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
            >
              <DownloadIcon size={16} />
              <span>Demander mon export</span>
            </button>

            <div className="flex w-full items-center gap-[10px] rounded-[12px] bg-fond p-[14px]">
              <ClockHistoryIcon size={16} className="shrink-0 text-encre" />
              <span className="text-[14px] font-normal leading-[21px] text-encre-80">
                Dernier export : {lastExportDate}
              </span>
            </div>
          </section>

          {/* Widget / Cookies */}
          <section className="flex flex-col gap-[16px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Cookies
            </h2>

            <div className="flex items-center gap-[14px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                <SlidersIcon size={18} />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                <span className="text-[14px] font-semibold leading-[21px] text-encre">
                  Préférences de cookies
                </span>
                <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                  Essentiels activés · mesure d’audience{" "}
                  {cookieAnalytics ? "activée" : "désactivée"} · marketing{" "}
                  {cookieMarketing ? "activé" : "désactivé"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCookiesOpen((prev) => !prev)}
                className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
              >
                Gérer
              </button>
            </div>

            {cookiesOpen && (
              <div className="flex flex-col gap-[12px] rounded-[12px] bg-fond p-[14px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-encre">
                    Mesure d’audience
                  </span>
                  <ToggleSwitch
                    checked={cookieAnalytics}
                    ariaLabel="Mesure d’audience"
                    onToggle={() => setCookieAnalytics((p) => !p)}
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-encre">
                    Cookies marketing
                  </span>
                  <ToggleSwitch
                    checked={cookieMarketing}
                    ariaLabel="Cookies marketing"
                    onToggle={() => setCookieMarketing((p) => !p)}
                  />
                </div>
              </div>
            )}
          </section>

          {/* Zone sensible (bg:#FDE8E8, border:1px #F73030, r:20px, p:24px) */}
          <section className="flex flex-col items-start gap-[14px] rounded-[20px] border border-[#F73030] bg-[#FDE8E8] p-[24px]">
            <div className="flex items-center gap-[10px]">
              <ExclamationTriangleIcon
                size={20}
                className="shrink-0 text-[#F73030]"
              />
              <h2 className="text-[20px] font-semibold leading-[26px] text-[#F73030]">
                Supprimer mon compte
              </h2>
            </div>

            <p className="text-[14px] font-normal leading-[21px] text-encre-80">
              Vos commandes en cours, garanties et abonnements seront clôturés.
              Cette action est définitive après un délai de réflexion de 14
              jours.
            </p>

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-[#F73030] bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-[#F73030] transition-colors hover:bg-blanc/80"
              >
                <TrashIcon size={16} className="text-encre" />
                <span>Supprimer mon compte</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-[10px]">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmDelete(false);
                    setNotice(
                      "Demande de suppression enregistrée (délai de réflexion de 14 jours)."
                    );
                  }}
                  className="inline-flex h-[42px] items-center justify-center rounded-[10px] bg-[#F73030] px-[18px] text-[14px] font-semibold text-blanc"
                >
                  Confirmer la suppression
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="inline-flex h-[42px] items-center justify-center rounded-[10px] bg-blanc px-[18px] text-[14px] font-semibold text-encre"
                >
                  Annuler
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
