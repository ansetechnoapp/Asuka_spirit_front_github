"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  ClockHistoryIcon,
  GeoPinIcon,
  MinusIcon,
  PhoneIcon,
  PlusIcon,
  SendIcon,
  ToolsIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { EnvelopeIcon } from "@/components/ec/EcIcons";
import { FIGMA_GRADIENTS, VITRINE_PHOTOS } from "@/data/figma-assets";

type ContactTopic = "Question produit" | "Commande" | "Entreprise" | "Autre";

const CONTACT_FAQ = [
  {
    id: "cfaq-1",
    q: "Quels sont les délais de livraison ?",
    a: "À Cotonou, Abomey-Calavi et Porto-Novo, on livre en 24 à 48 h. Ailleurs au Bénin, comptez 3 à 5 jours ouvrés.",
  },
  {
    id: "cfaq-2",
    q: "Les ordinateurs sont-ils garantis ?",
    a: "Oui, tous nos appareils bénéficient d’une garantie constructeur de 2 ans, pièces et main-d’œuvre, complétée en option par Assuk Assur.",
  },
  {
    id: "cfaq-3",
    q: "Puis-je tester les produits avant d’acheter ?",
    a: "Bien sûr : rendez-vous à l’Asuka Store Cotonou (Boulevard de la Marina, Haie Vive) pour tester toute la gamme en accès libre.",
  },
  {
    id: "cfaq-4",
    q: "Comment fonctionne AS Pay ?",
    a: "Vous réglez en 3, 6 ou 12 mois avec notre banque partenaire, sans frais en 3 fois, avec pré-validation en quelques minutes.",
  },
  {
    id: "cfaq-5",
    q: "Est-ce que Windows est déjà installé ?",
    a: "Oui, tous les ordinateurs REVO CORP et REVO Free sont livrés prêts à l’emploi avec Windows 11 installé et activé.",
  },
];

export function ContactClient() {
  const [topic, setTopic] = useState<ContactTopic>("Question produit");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>("cfaq-1");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setContact("");
    setMessage("");
  }

  const channels = [
    {
      title: "WhatsApp",
      desc: "Réponse en 5 minutes en moyenne",
      linkLabel: "+229 01 90 00 00 00",
      href: "https://wa.me/2290190000000",
      external: true,
      icon: <WhatsAppIcon size={22} />,
      bgImage: FIGMA_GRADIENTS.menthe,
    },
    {
      title: "Téléphone",
      desc: "7 j/7 de 8 h à 20 h",
      linkLabel: "+229 21 30 00 00",
      href: "tel:+22921300000",
      external: false,
      icon: <PhoneIcon size={22} />,
      bgImage: FIGMA_GRADIENTS.ciel,
    },
    {
      title: "E-mail",
      desc: "Réponse sous 24 h ouvrées",
      linkLabel: "contact@asukaspirit.com",
      href: "mailto:contact@asukaspirit.com",
      external: false,
      icon: <EnvelopeIcon size={22} />,
      bgImage: FIGMA_GRADIENTS.rosee,
    },
    {
      title: "Support technique",
      desc: "Diagnostic et réparation",
      linkLabel: "docteurasuka.com",
      href: "https://docteurasuka.com",
      external: true,
      icon: <ToolsIcon size={22} />,
      bgImage: FIGMA_GRADIENTS.lilasOrange,
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[48px] px-[20px] pb-[64px] pt-[24px] md:px-[40px] desktop:gap-[96px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
      {/* En-tête */}
      <section className="flex flex-col items-start gap-[14px]">
        <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
          Support &amp; contact
        </span>
        <h1 className="text-[36px] font-light leading-[42px] text-encre md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
          Parlons-en, on est là
        </h1>
        <p className="max-w-[760px] text-[16px] font-light leading-[26px] text-encre-70 desktop:text-[20px] desktop:leading-[30px]">
          Une question avant d&apos;acheter, un souci avec un appareil, un
          projet d&apos;entreprise ? Choisissez le canal qui vous arrange.
        </p>
      </section>

      {/* 4 Canaux — Dégradés signature Figma */}
      <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 desktop:grid-cols-4 desktop:gap-[20px]">
        {channels.map((card) => (
          <a
            key={card.title}
            href={card.href}
            target={card.external ? "_blank" : undefined}
            rel={card.external ? "noopener noreferrer" : undefined}
            className="group relative flex flex-col items-start gap-[12px] overflow-hidden rounded-[24px] p-[28px] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Image
              src={card.bgImage}
              alt=""
              fill
              sizes="(max-width: 1200px) 50vw, 314px"
              className="pointer-events-none object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-blanc/45 transition-colors group-hover:bg-blanc/30"
            />
            <span className="relative z-10 flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-blanc text-encre">
              {card.icon}
            </span>
            <h2 className="relative z-10 text-[20px] font-semibold leading-[26px] text-encre">
              {card.title}
            </h2>
            <p className="relative z-10 text-[14px] font-normal leading-[21px] text-encre-80">
              {card.desc}
            </p>
            <span className="relative z-10 mt-1 inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre">
              <span>{card.linkLabel}</span>
              <ArrowUpRightIcon size={16} />
            </span>
          </a>
        ))}
      </section>

      {/* Formulaire et boutique (minmax(0,1fr) | 460px) */}
      <section className="grid grid-cols-1 items-start gap-[32px] desktop:grid-cols-[minmax(0,1fr)_460px] desktop:gap-[40px]">
        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          className="shadow-figma-card flex flex-col gap-[20px] rounded-[24px] bg-blanc p-[24px] desktop:rounded-[32px] desktop:p-[40px]"
        >
          <h2 className="text-[28px] font-light leading-[34px] text-encre desktop:text-[32px] desktop:leading-[38.4px]">
            Écrivez-nous
          </h2>

          <div className="inline-flex w-full items-center gap-[4px] overflow-x-auto rounded-[12px] bg-surface p-[4px] sm:w-fit">
            {(
              ["Question produit", "Commande", "Entreprise", "Autre"] as const
            ).map((tab) => {
              const active = topic === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTopic(tab)}
                  className={`whitespace-nowrap rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                    active
                      ? "bg-blanc font-semibold text-encre"
                      : "font-normal text-encre-70 hover:text-encre"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="contact-name"
                className="text-[14px] font-semibold text-encre"
              >
                Nom complet
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Kofi Mensah"
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="contact-info"
                className="text-[14px] font-semibold text-encre"
              >
                E-mail ou téléphone
              </label>
              <input
                id="contact-info"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="kofi.mensah@gmail.com"
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[8px]">
            <label
              htmlFor="contact-msg"
              className="text-[14px] font-semibold text-encre"
            >
              Votre message
            </label>
            <textarea
              id="contact-msg"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Dites-nous tout, on vous répond vite."
              className="min-h-[140px] w-full resize-none rounded-[10px] border border-ligne bg-blanc p-[16px] text-[14px] leading-[21px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
            />
          </div>

          {sent && (
            <p
              role="status"
              className="rounded-[12px] bg-[#E3F5EA] px-4 py-3 text-[13px] font-semibold text-[#1E9E5A]"
            >
              Message envoyé ({topic}) ! Notre équipe vous répond très vite.
            </p>
          )}

          <div>
            <button
              type="submit"
              className="inline-flex h-[42px] items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
            >
              <SendIcon size={16} />
              <span>Envoyer mon message</span>
            </button>
          </div>
        </form>

        {/* Carte Asuka Store Cotonou (460px, bg:#222222, r:32px) — Photo / 6 Figma */}
        <aside className="shadow-figma-elevated flex flex-col overflow-hidden rounded-[24px] bg-encre text-blanc desktop:rounded-[32px]">
          <div className="relative h-[220px] w-full overflow-hidden desktop:h-[240px]">
            <Image
              src={VITRINE_PHOTOS.contactBanner}
              alt="Asuka Store Cotonou"
              fill
              sizes="(max-width: 1200px) 100vw, 460px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-start gap-[12px] p-[24px] desktop:p-[32px]">
            <h2 className="text-[24px] font-normal leading-[31.2px] text-blanc">
              Asuka Store Cotonou
            </h2>

            <div className="flex items-start gap-[10px] text-[14px] leading-[21px] text-blanc/90">
              <GeoPinIcon size={16} className="mt-0.5 shrink-0" />
              <span>Boulevard de la Marina, Haie Vive, Cotonou</span>
            </div>

            <div className="flex items-start gap-[10px] text-[14px] leading-[21px] text-blanc/90">
              <ClockHistoryIcon size={16} className="mt-0.5 shrink-0" />
              <span>Lun. au sam. 9 h à 20 h · dim. 10 h à 16 h</span>
            </div>

            <div className="flex items-start gap-[10px] text-[14px] leading-[21px] text-blanc/90">
              <PhoneIcon size={16} className="mt-0.5 shrink-0" />
              <span>+229 21 30 00 00</span>
            </div>

            <a
              href="https://maps.google.com/?q=Boulevard+de+la+Marina+Haie+Vive+Cotonou"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
            >
              <GeoPinIcon size={16} />
              <span>Itinéraire</span>
            </a>
          </div>
        </aside>
      </section>

      {/* Questions fréquentes */}
      <section className="flex flex-col">
        <h2 className="mb-2 text-[28px] font-light leading-[34px] text-encre desktop:text-[32px] desktop:leading-[35.2px]">
          Questions fréquentes
        </h2>
        <div className="flex flex-col divide-y divide-ligne">
          {CONTACT_FAQ.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className="flex flex-col gap-[10px] py-[22px]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenFaqId((prev) => (prev === item.id ? null : item.id))
                  }
                  className="flex w-full items-center justify-between gap-[12px] text-left"
                >
                  <span className="text-[18px] font-semibold leading-[24px] text-encre desktop:text-[20px] desktop:leading-[26px]">
                    {item.q}
                  </span>
                  {isOpen ? (
                    <MinusIcon size={20} className="shrink-0 text-encre" />
                  ) : (
                    <PlusIcon size={20} className="shrink-0 text-encre" />
                  )}
                </button>
                {isOpen && (
                  <p className="text-[15px] font-normal leading-[24px] text-encre-70 desktop:text-[16px]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
