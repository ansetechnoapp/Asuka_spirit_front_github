"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CLIENT_ORDERS,
  CONNECTED_DEVICES_SUMMARY,
  EC_NEWS_ITEMS,
} from "@/data/espace-client";
import { EC_NEWS_PHOTOS } from "@/data/figma-assets";
import {
  ArrowRightIcon,
  CalendarEventIcon,
  CartIcon,
  CloseIcon,
  GeoPinIcon,
  HeadsetIcon,
  ShieldCheckIcon,
  ToolsIcon,
  TruckIcon,
  WalletIcon,
} from "@/components/Icons";
import {
  BoxSeamIcon,
  ChatDotsIcon,
  LaptopIcon,
  LayersIcon,
  PencilIcon,
  RepeatIcon,
  ShieldExclamationIcon,
  ShieldLockIcon,
  StarFillIcon,
} from "@/components/ec/EcIcons";

const EC_NEWS_SLUGS: Record<string, string> = {
  "news-1": "/actualites/asuka-tech-day-2026",
  "news-2": "/actualites/benin-connecte-12-centres",
  "news-3": "/actualites/asuka-tech-day-2026",
};

export function EcAccueilClient() {
  const [showBanner, setShowBanner] = useState(true);

  const recentOrders = [CLIENT_ORDERS[0], CLIENT_ORDERS[2], CLIENT_ORDERS[3]];

  return (
    <>
      {/* En-tête de page */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex flex-col gap-[6px] desktop:gap-[8px]">
          <h1 className="text-[32px] font-light leading-[35.2px] text-encre md:text-[48px] md:leading-[52.8px] desktop:text-[32px] desktop:leading-[38.4px]">
            <span className="hidden desktop:inline">
              Bonjour Kofi, ravi de vous revoir
            </span>
            <span className="desktop:hidden">Bonjour Kofi</span>
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            <span className="hidden desktop:inline">
              Voici l&apos;essentiel de vos appareils et de vos commandes
              aujourd&apos;hui.
            </span>
            <span className="desktop:hidden">
              Voici l&apos;essentiel de vos appareils et commandes.
            </span>
          </p>
        </div>

        {/* Boutons d'action Desktop */}
        <div className="hidden items-center gap-[12px] desktop:flex">
          <Link
            href="/espace-client/localisation"
            className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
          >
            <GeoPinIcon size={16} />
            <span>Localiser un appareil</span>
          </Link>
          <Link
            href="/espace-client/support"
            className="inline-flex h-[42px] items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
          >
            <HeadsetIcon size={16} />
            <span>Parler au support</span>
          </Link>
        </div>
      </div>

      {/* Notification importante (bg:#FCF1DC, r:16px) */}
      {showBanner && (
        <div className="flex flex-col gap-[12px] rounded-[16px] bg-[#FCF1DC] p-[16px] desktop:flex-row desktop:items-center desktop:gap-[16px] desktop:px-[20px]">
          <div className="flex flex-1 items-center gap-[12px] desktop:gap-[16px]">
            <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-[#E89A12]">
              <ShieldExclamationIcon size={18} />
            </span>
            <div className="flex flex-col gap-[2px]">
              <span className="text-[14px] font-semibold leading-[21px] text-encre desktop:text-[16px] desktop:leading-[24px]">
                <span className="hidden desktop:inline">
                  La garantie de votre FIFA R se termine dans 12 jours
                </span>
                <span className="desktop:hidden">
                  Garantie FIFA R : plus que 12 jours
                </span>
              </span>
              <span className="hidden text-[14px] font-normal leading-[21px] text-encre-70 desktop:block">
                Prolongez-la en deux clics avec Assuk Assur et continuez à
                travailler l&apos;esprit tranquille.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-[16px]">
            <Link
              href="/espace-client/assurances"
              className="inline-flex h-[40px] w-full items-center justify-center rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol desktop:w-auto"
            >
              Prolonger ma garantie
            </Link>
            <button
              type="button"
              aria-label="Fermer la notification"
              onClick={() => setShowBanner(false)}
              className="hidden h-[28px] w-[28px] items-center justify-center text-encre-70 hover:text-encre desktop:flex"
            >
              <CloseIcon size={16} />
            </button>
          </div>
        </div>
      )}

      {/* 4 KPIs (2 col mobile, 4 col tablette & desktop) */}
      <section
        aria-label="Indicateurs clés"
        className="grid grid-cols-2 gap-[12px] md:grid-cols-4 desktop:gap-[20px]"
      >
        {[
          {
            label: "Commandes en cours",
            shortLabel: "Commandes",
            value: "02",
            note: "La REVO CORP 5 arrive demain",
            shortNote: "Une arrive demain",
            icon: <BoxSeamIcon size={18} />,
            href: "/espace-client/commandes",
          },
          {
            label: "Appareils connectés",
            shortLabel: "Appareils",
            value: "03",
            note: "Tous en ligne en ce moment",
            shortNote: "Tous en ligne",
            icon: <LaptopIcon size={18} />,
            href: "/espace-client/appareils",
          },
          {
            label: "Services actifs",
            shortLabel: "Services",
            value: "02",
            note: "Assuk Assur et AS Pay",
            shortNote: "Assuk Assur & AS Pay",
            icon: <LayersIcon size={18} />,
            href: "/espace-client/services",
          },
          {
            label: "Sécurité du compte",
            shortLabel: "Sécurité",
            value: "78 %",
            note: "Activez la double authentification",
            shortNote: "Activez la 2FA",
            icon: <ShieldLockIcon size={18} />,
            href: "/espace-client/securite",
          },
        ].map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="shadow-figma-kpi flex flex-col gap-[14px] rounded-[20px] bg-blanc p-[20px] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-figma-elevated desktop:p-[24px]"
          >
            <div className="flex items-center gap-[10px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                {kpi.icon}
              </span>
              <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                <span className="hidden desktop:inline">{kpi.label}</span>
                <span className="desktop:hidden">{kpi.shortLabel}</span>
              </span>
            </div>
            <span className="text-[40px] font-light leading-[44px] text-encre">
              {kpi.value}
            </span>
            <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
              <span className="hidden desktop:inline">{kpi.note}</span>
              <span className="desktop:hidden">{kpi.shortNote}</span>
            </span>
          </Link>
        ))}
      </section>

      {/* Grille principale 2 colonnes : Contenu gauche + Colonne droite 372px */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[minmax(0,1fr)_372px]">
        {/* COLONNE GAUCHE */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Commandes récentes */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Commandes récentes
              </h2>
              <Link
                href="/espace-client/commandes"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
              >
                <span>Voir mes commandes</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href="/espace-client/commandes"
                  className="flex items-center gap-[14px] py-[12px] transition-opacity hover:opacity-80"
                >
                  <div className="relative flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
                    <div className="relative h-[46px] w-[46px]">
                      <Image
                        src={order.productImage}
                        alt={order.productName}
                        fill
                        sizes="46px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <span className="truncate text-[14px] font-semibold leading-[21px] text-encre">
                      {order.productName}
                    </span>
                    <span className="truncate text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {order.id} · {order.shortDate}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-[6px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {order.amountFormatted}
                    </span>
                    <span
                      className={`inline-flex h-[24px] items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                        order.status === "en-route"
                          ? "bg-[#E6EDFC] text-[#3D6FE0]"
                          : "bg-[#E3F5EA] text-[#1E9E5A]"
                      }`}
                    >
                      {order.statusLabel}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Suivi express */}
            <div className="flex flex-col gap-[12px] rounded-[14px] bg-fond p-[16px] sm:flex-row sm:items-center sm:gap-[16px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-encre">
                <TruckIcon size={18} />
              </span>
              <div className="flex flex-1 flex-col gap-[8px]">
                <span className="text-[14px] font-semibold leading-[21px] text-encre">
                  REVO CORP 5 : livraison prévue demain entre 9 h et 12 h
                </span>
                <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-surface">
                  <div className="h-full w-[62%] rounded-[3px] bg-encre" />
                </div>
              </div>
              <Link
                href="/suivi"
                className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
              >
                Suivre
              </Link>
            </div>
          </section>

          {/* Widget / Mes appareils connectés */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Mes appareils connectés
              </h2>
              <Link
                href="/espace-client/appareils"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
              >
                <span>Gérer</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3 sm:gap-[16px]">
              {CONNECTED_DEVICES_SUMMARY.map((dev) => (
                <Link
                  key={dev.id}
                  href="/espace-client/appareils"
                  className="flex flex-col gap-[12px] rounded-[16px] border border-ligne p-[16px] transition-colors hover:border-encre"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="relative flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-fond">
                      <div className="relative h-[40px] w-[40px]">
                        <Image
                          src={dev.image}
                          alt={dev.name}
                          fill
                          sizes="40px"
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <span
                      className={`inline-flex h-[24px] items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                        dev.online
                          ? "bg-[#E3F5EA] text-[#1E9E5A]"
                          : "bg-surface text-encre-70"
                      }`}
                    >
                      {dev.statusLabel}
                    </span>
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {dev.name}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {dev.lastSeen}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Widget / Actualités AS World Tech (Photos éditoriales Figma 66:3812, 66:3819, 66:3826) */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Actualités AS World Tech
              </h2>
              <Link
                href="/actualites"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
              >
                <span>Toutes les actus</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
              {EC_NEWS_ITEMS.map((news) => {
                const photoSrc = EC_NEWS_PHOTOS[news.id] ?? news.image;
                const href = EC_NEWS_SLUGS[news.id] ?? "/actualites";
                return (
                  <Link
                    key={news.id}
                    href={href}
                    className="group flex flex-col gap-[10px]"
                  >
                    <div className="relative h-[110px] w-full overflow-hidden rounded-[14px] bg-surface">
                      <Image
                        src={photoSrc}
                        alt={news.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 225px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <span className="inline-flex h-[24px] w-fit items-center rounded-full bg-surface px-[12px] text-[12px] font-semibold leading-[14.4px] text-encre-70">
                      {news.badge}
                    </span>
                    <h3 className="text-[14px] font-semibold leading-[21px] text-encre transition-opacity group-hover:opacity-75">
                      {news.title}
                    </h3>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {news.date}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* COLONNE DROITE (372px) */}
        <aside className="flex flex-col gap-[24px]">
          {/* Widget / Mon profil (bg:#222222, r:20px, p:24px) */}
          <section className="flex flex-col gap-[16px] rounded-[20px] bg-encre p-[24px] text-blanc">
            <div className="flex items-center gap-[14px]">
              <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-blanc text-[16px] font-semibold text-encre">
                KM
              </span>
              <div className="flex min-w-0 flex-col gap-[2px]">
                <span className="truncate text-[20px] font-semibold leading-[26px] text-blanc">
                  Kofi Mensah
                </span>
                <span className="truncate text-[14px] font-normal leading-[21px] text-blanc/80">
                  kofi.mensah@gmail.com
                </span>
              </div>
            </div>

            <span className="inline-flex h-[26px] w-fit items-center gap-[6px] rounded-full bg-blanc px-[12px] text-[12px] font-semibold leading-[14.4px] text-encre">
              <StarFillIcon size={12} className="text-[#E89A12]" />
              <span>Client Premium</span>
            </span>

            <Link
              href="/espace-client/profil"
              className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
            >
              <PencilIcon size={16} />
              <span>Modifier mon profil</span>
            </Link>
          </section>

          {/* Widget / Actions rapides */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Actions rapides
            </h2>

            <div className="grid grid-cols-2 gap-[12px]">
              {[
                {
                  label: "Mon panier",
                  href: "/espace-client/panier",
                  icon: <CartIcon size={18} />,
                },
                {
                  label: "Localiser",
                  href: "/espace-client/localisation",
                  icon: <GeoPinIcon size={18} />,
                },
                {
                  label: "Support",
                  href: "/espace-client/support",
                  icon: <HeadsetIcon size={18} />,
                },
                {
                  label: "Réclamation",
                  href: "/espace-client/reclamations",
                  icon: <ChatDotsIcon size={18} />,
                },
              ].map((act) => (
                <Link
                  key={act.label}
                  href={act.href}
                  className="flex flex-col gap-[10px] rounded-[14px] bg-fond p-[16px] transition-colors hover:bg-surface"
                >
                  <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-blanc text-encre">
                    {act.icon}
                  </span>
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    {act.label}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Widget / Mes services */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Mes services
              </h2>
              <Link
                href="/espace-client/services"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
              >
                <span>Gérer</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              {[
                {
                  title: "Assuk Assur",
                  desc: "Couvre 2 appareils jusqu’au 14 mars 2027",
                  badge: "Actif",
                  badgeClass: "bg-[#E3F5EA] text-[#1E9E5A]",
                  icon: <ShieldCheckIcon size={18} />,
                  href: "/espace-client/assurances",
                },
                {
                  title: "AS Pay",
                  desc: "2 échéances restantes · prochaine le 5 nov.",
                  badge: "En cours",
                  badgeClass: "bg-[#E6EDFC] text-[#3D6FE0]",
                  icon: <WalletIcon size={18} />,
                  href: "/espace-client/paiements",
                },
                {
                  title: "Docteur Asuka",
                  desc: "Aucune réparation en cours",
                  badge: "Disponible",
                  badgeClass: "bg-surface text-encre-70",
                  icon: <ToolsIcon size={18} />,
                  href: "/espace-client/reclamations",
                },
              ].map((srv) => (
                <Link
                  key={srv.title}
                  href={srv.href}
                  className="flex items-center gap-[14px] py-[12px] transition-opacity hover:opacity-80"
                >
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                    {srv.icon}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {srv.title}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {srv.desc}
                    </span>
                  </div>
                  <span
                    className={`inline-flex h-[24px] shrink-0 items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${srv.badgeClass}`}
                  >
                    {srv.badge}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Widget / Rappels & échéances */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Rappels &amp; échéances
            </h2>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              {[
                {
                  title: "Garantie FIFA R",
                  desc: "Expire le 24 oct. 2026",
                  badge: "J-12",
                  badgeClass: "bg-[#FDE8E8] text-[#F73030]",
                  icon: <ShieldExclamationIcon size={18} />,
                },
                {
                  title: "Échéance AS Pay",
                  desc: "45.000 XOF le 5 nov.",
                  badge: "M-06",
                  badgeClass: "bg-[#FCF1DC] text-[#E89A12]",
                  icon: <CalendarEventIcon size={18} />,
                },
                {
                  title: "Abonnement Docteur Asuka",
                  desc: "Renouvellement le 1er déc.",
                  badge: "A-02",
                  badgeClass: "bg-surface text-encre-70",
                  icon: <RepeatIcon size={18} />,
                },
              ].map((rem) => (
                <div
                  key={rem.title}
                  className="flex items-center gap-[14px] py-[12px]"
                >
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                    {rem.icon}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {rem.title}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {rem.desc}
                    </span>
                  </div>
                  <span
                    className={`inline-flex h-[24px] shrink-0 items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${rem.badgeClass}`}
                  >
                    {rem.badge}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Widget / Sécurité du compte */}
          <section className="flex flex-col gap-[16px] rounded-[20px] bg-blanc p-[24px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Sécurité du compte
              </h2>
              <Link
                href="/espace-client/securite"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
              >
                <span>Renforcer</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="flex items-center gap-[12px]">
              <span className="text-[40px] font-light leading-[44px] text-encre">
                78 %
              </span>
              <div className="flex flex-1 flex-col gap-[6px]">
                <span className="text-[14px] font-semibold leading-[21px] text-[#1E9E5A]">
                  Bon niveau
                </span>
                <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-surface">
                  <div className="h-full w-[78%] rounded-[3px] bg-[#1E9E5A]" />
                </div>
              </div>
            </div>

            <p className="text-[14px] font-normal leading-[21px] text-encre-70">
              Encore un effort : la double authentification protège votre compte
              même si votre mot de passe fuite.
            </p>
          </section>

          {/* Widget / Pensé pour vous */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Pensé pour vous
              </h2>
              <Link
                href="/boutique"
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
              >
                <span>Boutique</span>
                <ArrowRightIcon size={14} />
              </Link>
            </div>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              <Link
                href="/boutique/as-watch-1"
                className="flex items-center gap-[14px] py-[12px] transition-opacity hover:opacity-80"
              >
                <div className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
                  <div className="relative h-[41px] w-[41px]">
                    <Image
                      src="/assets/products/as-watch-1.png"
                      alt="AS WATCH 1"
                      fill
                      sizes="41px"
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    AS WATCH 1
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Le duo parfait avec votre FIFA R
                  </span>
                </div>
                <span className="shrink-0 text-[14px] font-semibold leading-[21px] text-encre">
                  70.000 XOF
                </span>
              </Link>

              <Link
                href="/espace-client/assurances"
                className="flex items-center gap-[14px] py-[12px] transition-opacity hover:opacity-80"
              >
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <ShieldCheckIcon size={18} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Assuk Assur pour SHAKA X4
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Casse, vol, surtension : couverts
                  </span>
                </div>
                <span className="shrink-0 text-[14px] font-semibold leading-[21px] text-encre">
                  dès 2.500 XOF
                </span>
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </>
  );
}
