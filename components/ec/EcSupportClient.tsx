"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  BagIcon,
  ChevronRightIcon,
  MinusIcon,
  PersonIcon,
  PhoneIcon,
  PlusIcon,
  SearchIcon,
  ShieldCheckIcon,
  ToolsIcon,
  TruckIcon,
  WalletIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  BoxArrowUpRightIcon,
  ChatTextIcon,
  EnvelopeIcon,
  ExclamationCircleIcon,
  LaptopIcon,
} from "@/components/ec/EcIcons";

const SUPPORT_THEMES = [
  {
    id: "commandes",
    title: "Commandes & livraison",
    count: "14 articles",
    icon: "truck" as const,
  },
  {
    id: "paiement",
    title: "Paiement & AS Pay",
    count: "9 articles",
    icon: "wallet" as const,
  },
  {
    id: "garantie",
    title: "Garantie & assurance",
    count: "11 articles",
    icon: "shield" as const,
  },
  {
    id: "appareils",
    title: "Mes appareils",
    count: "18 articles",
    icon: "laptop" as const,
  },
  {
    id: "compte",
    title: "Mon compte",
    count: "7 articles",
    icon: "person" as const,
  },
  {
    id: "reparation",
    title: "Réparation Docteur Asuka",
    count: "6 articles",
    icon: "tools" as const,
  },
];

const FAQ_ITEMS = [
  {
    id: "faq-1",
    theme: "commandes",
    question: "Quels sont les délais de livraison ?",
    answer:
      "À Cotonou, Abomey-Calavi et Porto-Novo, on livre en 24 à 48 h. Ailleurs au Bénin, comptez 3 à 5 jours. Vous suivez tout en direct depuis « Mes commandes ».",
  },
  {
    id: "faq-2",
    theme: "paiement",
    question: "Comment fonctionne AS Pay ?",
    answer:
      "Choisissez 3, 6 ou 12 mois lors du paiement. La pré-validation est effectuée en quelques minutes avec notre banque partenaire, sans frais en 3 fois.",
  },
  {
    id: "faq-3",
    theme: "garantie",
    question: "Que couvre la garantie de 2 ans ?",
    answer:
      "La garantie constructeur couvre les pannes matérielles et défauts de fabrication pendant 24 mois, pièces et main-d’œuvre incluses chez Docteur Asuka.",
  },
  {
    id: "faq-4",
    theme: "commandes",
    question: "Puis-je tester un produit avant de l’acheter ?",
    answer:
      "Oui, toute la gamme Asuka Spirit est en démonstration libre à l’Asuka Store de Cotonou, 7 j/7 de 8 h à 20 h.",
  },
  {
    id: "faq-5",
    theme: "appareils",
    question: "Comment associer un nouvel appareil à mon compte ?",
    answer:
      "Allumez votre appareil, ouvrez l’application Asuka et scannez le QR code affiché depuis la section « Appareils connectés ».",
  },
];

const SUPPORT_REQUESTS = [
  {
    ref: "SUP-2026-112",
    subject: "Activer la garantie de la REVO CORP 5",
    service: "Administratif",
    date: "11 oct.",
    status: "En cours",
    statusTone: "warning" as const,
  },
  {
    ref: "SUP-2026-098",
    subject: "Devis pour 10 FIFA R (entreprise)",
    service: "Commercial",
    date: "2 oct.",
    status: "Résolue",
    statusTone: "success" as const,
  },
  {
    ref: "REC-2026-031",
    subject: "Écran FIFA R qui scintille",
    service: "Réclamation",
    date: "9 oct.",
    status: "En traitement",
    statusTone: "warning" as const,
  },
];

export function EcSupportClient() {
  const [query, setQuery] = useState("");
  const [activeTheme, setActiveTheme] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");
  const [notice, setNotice] = useState("");

  const filteredFaq = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (activeTheme && item.theme !== activeTheme) return false;
      if (
        q &&
        !item.question.toLowerCase().includes(q) &&
        !item.answer.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [query, activeTheme]);

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setActiveTheme(null);
  }

  return (
    <>
      {/* Hero aide (linear-gradient 45deg #2B2B2B -> #111111, r:24px, p:40px) */}
      <section className="bg-figma-dark-45 shadow-figma-kpi flex flex-col items-center gap-[18px] rounded-[24px] px-[24px] py-[32px] text-center text-blanc desktop:p-[40px]">
        <h1 className="max-w-[900px] text-[32px] font-light leading-[38px] text-blanc desktop:text-[48px] desktop:leading-[52.8px]">
          Comment pouvons-nous vous aider, Kofi ?
        </h1>
        <p className="max-w-[700px] text-[16px] font-light leading-[24px] text-blanc/75 desktop:text-[20px] desktop:leading-[30px]">
          Une vraie équipe à Cotonou, disponible 7 j/7 de 8 h à 20 h.
        </p>

        <form
          onSubmit={handleSearchSubmit}
          className="mt-1 flex h-[56px] w-full max-w-[640px] items-center gap-[12px] rounded-full bg-blanc pl-[20px] pr-[8px]"
        >
          <SearchIcon size={18} className="shrink-0 text-gris" />
          <label htmlFor="support-search-input" className="sr-only">
            Rechercher dans le centre d’aide
          </label>
          <input
            id="support-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex. : délai de livraison, activer AS Pay, garantie…"
            className="w-full bg-transparent text-[14px] leading-[24px] text-encre placeholder:text-gris focus:outline-none sm:text-[16px]"
          />
          <button
            type="submit"
            className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
          >
            Rechercher
          </button>
        </form>
      </section>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* 6 Thèmes (3x2 desktop) */}
      <section
        aria-label="Thèmes d’assistance"
        className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-3 desktop:gap-[16px]"
      >
        {SUPPORT_THEMES.map((theme) => {
          const isSelected = activeTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() =>
                setActiveTheme((prev) =>
                  prev === theme.id ? null : theme.id
                )
              }
              className={`flex items-center gap-[14px] rounded-[16px] bg-blanc p-[18px] text-left transition-colors ${
                isSelected
                  ? "ring-1 ring-encre"
                  : "hover:bg-blanc/80"
              }`}
            >
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                {theme.icon === "truck" && <TruckIcon size={18} />}
                {theme.icon === "wallet" && <WalletIcon size={18} />}
                {theme.icon === "shield" && <ShieldCheckIcon size={18} />}
                {theme.icon === "laptop" && <LaptopIcon size={18} />}
                {theme.icon === "person" && <PersonIcon size={18} />}
                {theme.icon === "tools" && <ToolsIcon size={18} />}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                <span className="truncate text-[14px] font-semibold leading-[21px] text-encre">
                  {theme.title}
                </span>
                <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                  {theme.count}
                </span>
              </div>
              <ChevronRightIcon size={16} className="shrink-0 text-encre-70" />
            </button>
          );
        })}
      </section>

      {/* Grille 2 colonnes : FAQ + Demandes (flex-1) | Contact + Canaux directs (400px) */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[minmax(0,1fr)_400px]">
        {/* Colonne gauche */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Questions fréquentes */}
          <section className="flex flex-col rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
            <div className="mb-2 flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Questions fréquentes
              </h2>
              <button
                type="button"
                onClick={() => {
                  setActiveTheme(null);
                  setQuery("");
                }}
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
              >
                <span>Toute la FAQ</span>
                <ArrowRightIcon size={14} />
              </button>
            </div>

            {filteredFaq.length > 0 ? (
              <div className="flex flex-col divide-y divide-ligne">
                {filteredFaq.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-[10px] px-[4px] py-[18px]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className="flex w-full items-center justify-between gap-[12px] text-left"
                      >
                        <span className="text-[16px] font-semibold leading-[24px] text-encre">
                          {item.question}
                        </span>
                        {isOpen ? (
                          <MinusIcon size={18} className="shrink-0 text-encre" />
                        ) : (
                          <PlusIcon size={18} className="shrink-0 text-encre" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="py-6 text-[14px] text-encre-70">
                Aucun article trouvé pour cette recherche.
              </p>
            )}
          </section>

          {/* Widget / Mes demandes de support */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Mes demandes de support
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-fond text-[11px] font-semibold leading-[13.2px] text-encre-70">
                    <th className="rounded-l-[10px] px-[14px] py-[10px]">
                      Référence
                    </th>
                    <th className="px-[14px] py-[10px]">Sujet</th>
                    <th className="px-[14px] py-[10px]">Service</th>
                    <th className="px-[14px] py-[10px]">Date</th>
                    <th className="rounded-r-[10px] px-[14px] py-[10px]">
                      Statut
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ligne/60 text-[14px] leading-[21px]">
                  {SUPPORT_REQUESTS.map((req) => (
                    <tr key={req.ref}>
                      <td className="whitespace-nowrap px-[14px] py-[14px] font-semibold text-encre">
                        {req.ref}
                      </td>
                      <td className="px-[14px] py-[14px] text-encre">
                        {req.subject}
                      </td>
                      <td className="whitespace-nowrap px-[14px] py-[14px] text-encre">
                        {req.service}
                      </td>
                      <td className="whitespace-nowrap px-[14px] py-[14px] text-encre">
                        {req.date}
                      </td>
                      <td className="px-[14px] py-[14px]">
                        <span
                          className={`inline-flex h-[24px] items-center whitespace-nowrap rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                            req.statusTone === "success"
                              ? "bg-[#E3F5EA] text-[#1E9E5A]"
                              : "bg-[#FCF1DC] text-[#E89A12]"
                          }`}
                        >
                          {req.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Colonne droite (400px) */}
        <aside className="flex flex-col gap-[24px]">
          {/* Widget / Nous contacter */}
          <section className="flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="mb-1 text-[20px] font-semibold leading-[26px] text-encre">
              Nous contacter
            </h2>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              <button
                type="button"
                onClick={() =>
                  setNotice(
                    "Demande orientée vers le Service administratif (factures, garanties, compte)."
                  )
                }
                className="flex items-center gap-[14px] py-[12px] text-left transition-opacity hover:opacity-75"
              >
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <ChatTextIcon size={18} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Service administratif
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Factures, garanties, compte
                  </span>
                </div>
                <ChevronRightIcon size={16} className="shrink-0 text-encre-70" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setNotice(
                    "Demande orientée vers le Service commercial (devis, entreprises, revendeurs)."
                  )
                }
                className="flex items-center gap-[14px] py-[12px] text-left transition-opacity hover:opacity-75"
              >
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <BagIcon size={18} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Service commercial
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Devis, entreprises, revendeurs
                  </span>
                </div>
                <ChevronRightIcon size={16} className="shrink-0 text-encre-70" />
              </button>

              <Link
                href="/espace-client/reclamations"
                className="flex items-center gap-[14px] py-[12px] text-left transition-opacity hover:opacity-75"
              >
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <ExclamationCircleIcon size={18} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Réclamation
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Un problème avec une commande
                  </span>
                </div>
                <ChevronRightIcon size={16} className="shrink-0 text-encre-70" />
              </Link>
            </div>
          </section>

          {/* Canaux directs (bg:#222222, r:20px, p:24px) */}
          <section className="flex flex-col gap-[12px] rounded-[20px] bg-encre p-[24px] text-blanc">
            <h2 className="text-[20px] font-semibold leading-[26px] text-blanc">
              Besoin d’une réponse tout de suite ?
            </h2>

            <a
              href="https://wa.me/2290190000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-[12px] rounded-[14px] bg-blanc/[0.08] p-[14px] transition-colors hover:bg-blanc/[0.14]"
            >
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-encre">
                <WhatsAppIcon size={18} />
              </span>
              <div className="flex min-w-0 flex-col gap-[2px]">
                <span className="text-[14px] font-semibold leading-[21px] text-blanc">
                  WhatsApp
                </span>
                <span className="truncate text-[12px] font-normal leading-[16.8px] text-blanc/70">
                  +229 01 90 00 00 00 · réponse en 5 min
                </span>
              </div>
            </a>

            <a
              href="tel:+22921300000"
              className="flex items-center gap-[12px] rounded-[14px] bg-blanc/[0.08] p-[14px] transition-colors hover:bg-blanc/[0.14]"
            >
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-encre">
                <PhoneIcon size={18} />
              </span>
              <div className="flex min-w-0 flex-col gap-[2px]">
                <span className="text-[14px] font-semibold leading-[21px] text-blanc">
                  Téléphone
                </span>
                <span className="truncate text-[12px] font-normal leading-[16.8px] text-blanc/70">
                  +229 21 30 00 00 · 8 h à 20 h
                </span>
              </div>
            </a>

            <a
              href="mailto:support@asukaspirit.com"
              className="flex items-center gap-[12px] rounded-[14px] bg-blanc/[0.08] p-[14px] transition-colors hover:bg-blanc/[0.14]"
            >
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-encre">
                <EnvelopeIcon size={18} />
              </span>
              <div className="flex min-w-0 flex-col gap-[2px]">
                <span className="text-[14px] font-semibold leading-[21px] text-blanc">
                  E-mail
                </span>
                <span className="truncate text-[12px] font-normal leading-[16.8px] text-blanc/70">
                  support@asukaspirit.com
                </span>
              </div>
            </a>
          </section>

          {/* Lien Docteur Asuka */}
          <a
            href="https://docteurasuka.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[12px] rounded-[16px] border border-ligne bg-blanc p-[18px] transition-colors hover:border-encre"
          >
            <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
              <ToolsIcon size={18} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <span className="text-[14px] font-semibold leading-[21px] text-encre">
                Support technique
              </span>
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                Assuré par docteurasuka.com
              </span>
            </div>
            <BoxArrowUpRightIcon size={16} className="shrink-0 text-encre" />
          </a>
        </aside>
      </div>
    </>
  );
}
