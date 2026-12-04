"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRightIcon,
  LightningIcon,
  PersonIcon,
  SendIcon,
} from "@/components/Icons";
import { LaptopIcon, UploadIcon } from "@/components/ec/EcIcons";
import { FIGMA_GRADIENTS, VITRINE_PHOTOS } from "@/data/figma-assets";

type OfferFilter = "tout" | "emplois" | "stages";

interface JobOffer {
  id: string;
  title: string;
  department: string;
  contract: string;
  location: string;
  kind: "emplois" | "stages";
}

const JOB_OFFERS: JobOffer[] = [
  {
    id: "job-1",
    title: "Technicien·ne réparation multimarque",
    department: "Docteur Asuka",
    contract: "CDI",
    location: "Cotonou",
    kind: "emplois",
  },
  {
    id: "job-2",
    title: "Conseiller·ère de vente boutique",
    department: "Commerce",
    contract: "CDI",
    location: "Cotonou",
    kind: "emplois",
  },
  {
    id: "job-3",
    title: "Développeur·se full-stack",
    department: "Produit digital",
    contract: "CDI",
    location: "Cotonou · hybride",
    kind: "emplois",
  },
  {
    id: "job-4",
    title: "Responsable programmes communautaires",
    department: "Africa Connected",
    contract: "CDD 12 mois",
    location: "Parakou",
    kind: "emplois",
  },
  {
    id: "job-5",
    title: "Stage design UI/UX",
    department: "Produit digital",
    contract: "Stage 6 mois",
    location: "Cotonou",
    kind: "stages",
  },
  {
    id: "job-6",
    title: "Stage marketing digital",
    department: "Marketing",
    contract: "Stage 4 mois",
    location: "Cotonou",
    kind: "stages",
  },
];

function HeartSvg({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export function CarrieresClient() {
  const [filter, setFilter] = useState<OfferFilter>("tout");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [domain, setDomain] = useState("");
  const [cvName, setCvName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const visibleOffers = useMemo(
    () =>
      filter === "tout"
        ? JOB_OFFERS
        : JOB_OFFERS.filter((o) => o.kind === filter),
    [filter]
  );

  function handleApplyClick(offer: JobOffer) {
    setDomain(`${offer.title} (${offer.department})`);
    setSubmitted(false);
    const el = document.getElementById("candidature-spontanee");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
    setFullName("");
    setEmail("");
    setDomain("");
    setCvName("");
  }

  return (
    <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[48px] px-[20px] pb-[64px] pt-[24px] md:px-[40px] desktop:gap-[96px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
      {/* Hero — Photo / 2 Figma (72:16814) + Voile */}
      <section className="shadow-figma-elevated relative flex min-h-[440px] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-encre p-[24px] text-blanc md:p-[40px] desktop:min-h-[560px] desktop:rounded-[32px] desktop:p-[64px]">
        <Image
          src={VITRINE_PHOTOS.carrieresHero}
          alt="Carrières ASUKA SPIRIT"
          fill
          priority
          sizes="(max-width: 1512px) 100vw, 1316px"
          className="pointer-events-none object-cover"
        />
        <div
          aria-hidden="true"
          className="bg-figma-voile-mobile desktop:bg-figma-voile-desktop pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 flex max-w-[760px] flex-col items-start gap-[14px] desktop:gap-[18px]">
          <span className="inline-flex h-[26px] items-center rounded-full bg-blanc/[0.18] px-[14px] text-[12px] font-semibold leading-[14.4px] text-blanc backdrop-blur-sm">
            Carrières
          </span>
          <h1 className="text-[32px] font-light leading-[35.2px] text-blanc md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
            Construisez la tech africaine avec nous
          </h1>
          <p className="max-w-[620px] text-[15px] font-light leading-[24px] text-blanc/85 desktop:text-[20px] desktop:leading-[30px]">
            Ingénieurs, techniciens, vendeurs, designers : nous cherchons des
            personnes curieuses, exigeantes et bienveillantes.
          </p>
          <a
            href="#offres"
            className="mt-1 inline-flex h-[48px] items-center justify-center rounded-[12px] bg-encre-80 px-[20px] text-[16px] font-semibold leading-[24px] text-blanc transition-colors hover:bg-encre"
          >
            Voir les offres
          </a>
        </div>
      </section>

      {/* Pourquoi nous rejoindre + 4 Avantages */}
      <section className="flex flex-col gap-[32px] desktop:gap-[48px]">
        <div className="flex flex-col items-start gap-[14px]">
          <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
            Pourquoi nous rejoindre
          </span>
          <h2 className="max-w-[900px] text-[32px] font-light leading-[38px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
            Un travail qui a du sens, une équipe qui vous fait grandir
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 desktop:grid-cols-4 desktop:gap-[20px]">
          {[
            {
              title: "De l’impact",
              desc: "Vos projets touchent des milliers de familles et d’écoles.",
              icon: <LightningIcon size={22} />,
            },
            {
              title: "De la formation",
              desc: "Un budget formation et du mentorat dès le premier mois.",
              icon: <PersonIcon size={22} />,
            },
            {
              title: "Le bon matériel",
              desc: "Votre poste Asuka, et AS Pay à taux zéro pour vous équiper.",
              icon: <LaptopIcon size={22} />,
            },
            {
              title: "Une vraie équipe",
              desc: "Mutuelle, déjeuners partagés et horaires aménagés.",
              icon: <HeartSvg size={22} />,
            },
          ].map((perk) => (
            <article
              key={perk.title}
              className="shadow-figma-card flex flex-col items-start gap-[12px] rounded-[24px] bg-blanc p-[28px]"
            >
              <span className="flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-fond text-encre">
                {perk.icon}
              </span>
              <h3 className="text-[20px] font-semibold leading-[26px] text-encre">
                {perk.title}
              </h3>
              <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                {perk.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Offres d'emploi et stages */}
      <section id="offres" className="flex flex-col gap-[20px] scroll-mt-[96px]">
        <div className="flex flex-col justify-between gap-[16px] md:flex-row md:items-center">
          <h2 className="text-[28px] font-light leading-[34px] text-encre desktop:text-[32px] desktop:leading-[35.2px]">
            Offres d&apos;emploi et stages
          </h2>

          <div className="inline-flex w-fit items-center gap-[4px] rounded-[12px] bg-surface p-[4px]">
            {(
              [
                { id: "tout", label: "Tout (6)" },
                { id: "emplois", label: "Emplois (4)" },
                { id: "stages", label: "Stages (2)" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                    active
                      ? "bg-blanc font-semibold text-encre"
                      : "font-normal text-encre-70 hover:text-encre"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-[16px]">
          {visibleOffers.map((offer) => (
            <article
              key={offer.id}
              className="shadow-figma-card flex flex-col items-start justify-between gap-[16px] rounded-[20px] bg-blanc px-[24px] py-[20px] sm:flex-row sm:items-center desktop:px-[28px] desktop:py-[22px]"
            >
              <div className="flex flex-col gap-[8px]">
                <h3 className="text-[18px] font-semibold leading-[24px] text-encre">
                  {offer.title}
                </h3>
                <div className="flex flex-wrap items-center gap-[8px] text-[12px] font-semibold leading-[14.4px] text-encre-70">
                  <span className="inline-flex h-[24px] items-center rounded-full bg-surface px-[12px]">
                    {offer.department}
                  </span>
                  <span className="inline-flex h-[24px] items-center rounded-full bg-surface px-[12px]">
                    {offer.contract}
                  </span>
                  <span className="inline-flex h-[24px] items-center rounded-full bg-surface px-[12px]">
                    {offer.location}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleApplyClick(offer)}
                className="inline-flex h-[42px] shrink-0 items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre transition-colors hover:bg-encre hover:text-blanc"
              >
                <span>Postuler</span>
                <ArrowRightIcon size={15} />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Candidature spontanée (72:16951) — Dégradé Pêche Figma */}
      <section
        id="candidature-spontanee"
        className="relative grid scroll-mt-[96px] grid-cols-1 gap-[32px] overflow-hidden rounded-[24px] p-[28px] desktop:grid-cols-[minmax(0,1fr)_520px] desktop:gap-[48px] desktop:rounded-[32px] desktop:p-[56px]"
      >
        <Image
          src={FIGMA_GRADIENTS.peche}
          alt=""
          fill
          sizes="(max-width: 1512px) 100vw, 1316px"
          className="pointer-events-none object-cover"
        />

        <div className="relative z-10 flex flex-col justify-center gap-[12px]">
          <h2 className="text-[32px] font-light leading-[35.2px] text-encre md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
            Votre profil n&apos;est pas dans la liste ?
          </h2>
          <p className="max-w-[440px] text-[16px] font-light leading-[24px] text-encre-80 desktop:text-[20px] desktop:leading-[30px]">
            Envoyez-nous une candidature spontanée. On lit tout, et on revient
            vers vous sous 15 jours.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="shadow-figma-elevated relative z-10 flex flex-col gap-[16px] rounded-[24px] bg-blanc p-[24px] desktop:p-[32px]"
        >
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="car-name"
              className="text-[13px] font-semibold text-encre"
            >
              Nom complet
            </label>
            <input
              id="car-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ex. : Aminata Dossou"
              className="h-[46px] w-full rounded-[10px] border border-ligne bg-blanc px-[14px] text-[15px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="car-email"
              className="text-[13px] font-semibold text-encre"
            >
              Adresse e-mail
            </label>
            <input
              id="car-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aminata@exemple.com"
              className="h-[46px] w-full rounded-[10px] border border-ligne bg-blanc px-[14px] text-[15px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="car-domain"
              className="text-[13px] font-semibold text-encre"
            >
              Poste ou domaine visé
            </label>
            <input
              id="car-domain"
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="Ex. : Technicien réparation, Design UI/UX…"
              className="h-[46px] w-full rounded-[10px] border border-ligne bg-blanc px-[14px] text-[15px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <span className="text-[13px] font-semibold text-encre">
              CV (PDF, max 5 Mo)
            </span>
            <label className="flex cursor-pointer items-center gap-[12px] rounded-[12px] border border-dashed border-ligne bg-blanc p-[16px] transition-colors hover:border-encre">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                <UploadIcon size={16} />
              </span>
              <span className="flex min-w-0 flex-col gap-[2px]">
                <span className="truncate text-[14px] font-semibold leading-[20px] text-encre">
                  {cvName || "Importer mon CV au format PDF"}
                </span>
                <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                  PDF uniquement, 5 Mo maximum
                </span>
              </span>
              <input
                type="file"
                accept=".pdf"
                className="sr-only"
                onChange={(e) =>
                  setCvName(e.target.files?.[0]?.name ?? "")
                }
              />
            </label>
          </div>

          {submitted && (
            <p
              role="status"
              className="rounded-[10px] bg-[#E3F5EA] px-4 py-3 text-[13px] font-semibold text-[#1E9E5A]"
            >
              Candidature envoyée ! Notre équipe RH revient vers vous sous 7
              jours.
            </p>
          )}

          <button
            type="submit"
            className="mt-1 inline-flex h-[46px] items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
          >
            <SendIcon size={16} />
            <span>Envoyer ma candidature</span>
          </button>
        </form>
      </section>
    </main>
  );
}
