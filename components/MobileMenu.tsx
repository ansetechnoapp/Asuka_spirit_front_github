"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product3DPreview } from "@/components/Product3DPreview";
import {
  ArrowRightIcon,
  AsukaSpadeIcon,
  CartIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  PersonIcon,
  ShieldCheckIcon,
  ToolsIcon,
  WalletIcon,
  WhatsAppIcon,
} from "@/components/Icons";

interface MobileMenuProps {
  open: boolean;
  lineCount: number;
  onClose: () => void;
}

type SubMenuKey = "Ordinateurs" | "Lunettes" | "Montres" | "Services";

interface SubMenuGroupItem {
  label: string;
  subtitle?: string;
  href: string;
  image?: string;
  icon?: "wallet" | "shield" | "tools";
}

interface SubMenuConfig {
  title: string;
  featured?: {
    badge: string;
    name: string;
    subtitle: string;
    image: string;
    href: string;
  };
  groups: Array<{
    title: string;
    items: SubMenuGroupItem[];
  }>;
  seeAllLabel: string;
  seeAllHref: string;
}

const SUB_MENUS: Record<SubMenuKey, SubMenuConfig> = {
  Ordinateurs: {
    title: "Ordinateurs",
    featured: {
      badge: "Nouveauté",
      name: "REVO CORP 5",
      subtitle: "L’ordinateur de bureau réinventé · 500.000 XOF",
      image: "/assets/products/revo-corp-5.png",
      href: "/boutique/revo-corp-5",
    },
    groups: [
      {
        title: "Gamme REVO CORP",
        items: [
          { label: "REVO CORP 1", href: "/boutique?cat=Ordinateurs" },
          { label: "REVO CORP 2", href: "/boutique?cat=Ordinateurs" },
          { label: "REVO CORP 3", href: "/boutique?cat=Ordinateurs" },
          {
            label: "REVO CORP 5",
            href: "/boutique/revo-corp-5",
            image: "/assets/products/revo-corp-5.png",
          },
        ],
      },
      {
        title: "Gamme REVO Free",
        items: [
          {
            label: "FIFA R",
            href: "/boutique/fifa-r",
            image: "/assets/products/fifa-r.png",
          },
          {
            label: "CHANGO R",
            href: "/boutique/chango-r",
            image: "/assets/products/chango-r.png",
          },
        ],
      },
    ],
    seeAllLabel: "Voir tous les ordinateurs",
    seeAllHref: "/boutique?cat=Ordinateurs",
  },
  Lunettes: {
    title: "Lunettes",
    featured: {
      badge: "Nouveauté",
      name: "SHAKA X4",
      subtitle: "L’avenir se porte sur le nez · 200.000 XOF",
      image: "/assets/products/shaka-x4.png",
      href: "/boutique/shaka-x4",
    },
    groups: [
      {
        title: "Lunettes connectées",
        items: [
          {
            label: "SHAKA X4",
            href: "/boutique/shaka-x4",
            image: "/assets/products/shaka-x4.png",
          },
          { label: "Aventor", href: "/boutique?cat=Lunettes" },
          { label: "AS PHIL", href: "/boutique?cat=Lunettes" },
        ],
      },
    ],
    seeAllLabel: "Voir toutes les lunettes",
    seeAllHref: "/boutique?cat=Lunettes",
  },
  Montres: {
    title: "Montres",
    featured: {
      badge: "Nouveauté",
      name: "AS WATCH 3",
      subtitle: "Pour ceux qui créent le futur · 110.000 XOF",
      image: "/assets/products/as-watch-3.png",
      href: "/boutique/as-watch-3",
    },
    groups: [
      {
        title: "Montres connectées",
        items: [
          {
            label: "AS WATCH 1",
            href: "/boutique/as-watch-1",
            image: "/assets/products/as-watch-1.png",
          },
          {
            label: "AS WATCH 2",
            href: "/boutique/as-watch-2",
            image: "/assets/products/as-watch-2.png",
          },
          {
            label: "AS WATCH 3",
            href: "/boutique/as-watch-3",
            image: "/assets/products/as-watch-3.png",
          },
        ],
      },
    ],
    seeAllLabel: "Voir toutes les montres",
    seeAllHref: "/boutique?cat=Montres",
  },
  Services: {
    title: "Services",
    groups: [
      {
        title: "Nos services",
        items: [
          {
            label: "AS Pay",
            subtitle: "Payer en 3, 6 ou 12 mois",
            href: "/as-pay",
            icon: "wallet",
          },
          {
            label: "Assuk Assur",
            subtitle: "Casse, vol, surtension couverts",
            href: "/services#assuk-assur",
            icon: "shield",
          },
          {
            label: "Docteur Asuka",
            subtitle: "Réparation multimarque",
            href: "/services#docteur-asuka",
            icon: "tools",
          },
        ],
      },
    ],
    seeAllLabel: "Voir tous nos services",
    seeAllHref: "/services",
  },
};

const ROOT_LINKS: Array<
  | { label: string; subMenu: SubMenuKey }
  | { label: string; href: string }
> = [
  { label: "Ordinateurs", subMenu: "Ordinateurs" },
  { label: "Lunettes", subMenu: "Lunettes" },
  { label: "Montres", subMenu: "Montres" },
  { label: "Moniteurs", href: "/boutique?cat=Moniteurs" },
  { label: "Accessoires", href: "/boutique?cat=Accessoires" },
  { label: "Services", subMenu: "Services" },
  { label: "Programmes", href: "/programmes" },
  { label: "Nous", href: "/nous" },
  { label: "Actualités", href: "/actualites" },
];

/**
 * Menu Mobile (390px) & Tablette (768px, tiroir 420px sur fond sombre 45 %)
 * Conforme aux frames Figma M/T · Menu (67:14160, 82:20109) et sous-menus 82:19914..82:20318.
 */
export function MobileMenu({ open, lineCount, onClose }: MobileMenuProps) {
  const [activeSub, setActiveSub] = useState<SubMenuKey | null>(null);
  const [direction, setDirection] = useState<"left" | "right">("left");

  if (!open) return null;

  function handleClose() {
    setActiveSub(null);
    setDirection("left");
    onClose();
  }

  function openSubMenu(key: SubMenuKey) {
    setDirection("left");
    setActiveSub(key);
  }

  function backToRoot() {
    setDirection("right");
    setActiveSub(null);
  }

  const subConfig = activeSub ? SUB_MENUS[activeSub] : null;
  const animClass =
    direction === "left"
      ? "animate-figma-slide-left"
      : "animate-figma-slide-right";

  return (
    <div
      className="animate-figma-fade fixed inset-0 z-50 flex bg-[#121212]/45 backdrop-blur-[2px] desktop:hidden"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navigation"
    >
      {/* Panneau plein ecran mobile (< 768px) / Tiroir gauche 420px tablette (768px-1199px) */}
      <div
        className="animate-figma-slide-left shadow-figma-elevated flex h-full w-full flex-col bg-blanc md:w-[420px]"
        onClick={(e) => e.stopPropagation()}
      >
        {!subConfig ? (
          <div key="root" className={`flex h-full flex-col ${animClass}`}>
            {/* En-tete menu (64px) */}
            <div className="flex h-[64px] shrink-0 items-center justify-between pl-[20px] pr-[16px]">
              <Link
                href="/boutique"
                onClick={handleClose}
                aria-label="Accueil ASUKA SPIRIT"
                className="flex items-center"
              >
                <AsukaSpadeIcon className="h-[25px] w-[22px]" />
              </Link>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Fermer le menu"
                className="flex h-[40px] w-[40px] items-center justify-center text-encre"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            {/* Liste principale (Montserrat 400 24px lh:31.2, h:64px par ligne) */}
            <nav
              aria-label="Navigation principale mobile"
              className="flex-1 overflow-y-auto px-[20px] py-[8px]"
            >
              <div className="flex flex-col divide-y divide-ligne/60">
                {ROOT_LINKS.map((item) =>
                  "subMenu" in item ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => openSubMenu(item.subMenu)}
                      className="flex h-[64px] w-full items-center justify-between gap-[8px] py-[16px] text-left transition-opacity hover:opacity-75"
                    >
                      <span className="text-[24px] font-normal leading-[31.2px] text-encre">
                        {item.label}
                      </span>
                      <ChevronRightIcon
                        size={18}
                        className="shrink-0 text-encre-70"
                      />
                    </button>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={handleClose}
                      className="flex h-[64px] items-center justify-between py-[16px] text-[24px] font-normal leading-[31.2px] text-encre transition-opacity hover:opacity-75"
                    >
                      <span>{item.label}</span>
                    </Link>
                  )
                )}
              </div>
            </nav>

            {/* Pied du menu (bg:#F8F8F8, pad:20/20/32/20, gap:12) */}
            <div className="flex shrink-0 flex-col gap-[12px] bg-fond px-[20px] pb-[32px] pt-[20px]">
              <Link
                href="/connexion"
                onClick={handleClose}
                className="inline-flex h-[42px] w-full items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors duration-150 ease-out hover:bg-bouton-survol"
              >
                <PersonIcon size={16} />
                <span>Mon espace client</span>
              </Link>

              <Link
                href="/panier"
                onClick={handleClose}
                className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors duration-150 ease-out hover:bg-surface"
              >
                <CartIcon size={16} />
                <span>Mon panier ({lineCount})</span>
              </Link>

              <div className="flex items-center justify-center gap-[20px] pt-1 text-encre">
                <a
                  href="https://instagram.com/asukaspirit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  onClick={handleClose}
                >
                  <InstagramIcon size={18} />
                </a>
                <a
                  href="https://linkedin.com/company/asuka-spirit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  onClick={handleClose}
                >
                  <LinkedInIcon size={18} />
                </a>
                <a
                  href="https://facebook.com/asukaspirit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  onClick={handleClose}
                >
                  <FacebookIcon size={18} />
                </a>
                <a
                  href="https://wa.me/2290197484712"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  onClick={handleClose}
                >
                  <WhatsAppIcon size={18} />
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div
            key={activeSub}
            className={`flex h-full flex-col px-[20px] pb-[28px] ${animClass}`}
          >
            {/* Barre retour < Menu + Fermer X */}
            <div className="flex h-[64px] shrink-0 items-center justify-between gap-[8px]">
              <button
                type="button"
                onClick={backToRoot}
                className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70"
              >
                <ChevronLeftIcon size={18} />
                <span>Menu</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Fermer le menu"
                className="flex h-[40px] w-[40px] items-center justify-center text-encre"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            {/* Contenu scrollable du sous-menu */}
            <div className="flex flex-1 flex-col gap-[20px] overflow-y-auto pt-[4px]">
              <h2 className="text-[32px] font-light leading-[35.2px] text-encre">
                {subConfig.title}
              </h2>

              {/* Carte Produit vedette (r:20px, bg:#F8F8F8, p:14px) */}
              {subConfig.featured && (
                <Link
                  href={subConfig.featured.href}
                  onClick={handleClose}
                  className="flex items-center gap-[14px] rounded-[20px] bg-fond p-[14px] transition-colors hover:bg-surface/70"
                >
                  <div className="relative flex h-[88px] w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-blanc">
                    <Product3DPreview
                      src={subConfig.featured.image}
                      alt={subConfig.featured.name}
                      sizes="72px"
                      className="h-full w-full"
                      imageWrapperClassName="h-[78%] w-[78%]"
                      shadowClassName="bottom-1.5 h-[6px] w-[54%] blur-[3px]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col items-start gap-[4px]">
                    <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
                      {subConfig.featured.badge}
                    </span>
                    <span className="text-[16px] font-semibold leading-[24px] text-encre">
                      {subConfig.featured.name}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {subConfig.featured.subtitle}
                    </span>
                  </div>
                </Link>
              )}

              {/* Groupes de liens */}
              {subConfig.groups.map((group) => (
                <div key={group.title} className="flex flex-col">
                  <span className="pb-[6px] text-[11px] font-semibold leading-[13.2px] text-encre-70">
                    {group.title}
                  </span>
                  <div className="flex flex-col divide-y divide-ligne/60">
                    {group.items.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={handleClose}
                        className="flex items-center gap-[12px] py-[10px] transition-opacity hover:opacity-75"
                      >
                        {item.image && (
                          <span className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[9px] bg-fond">
                            <span className="relative h-[37px] w-[37px]">
                              <Image
                                src={item.image}
                                alt={item.label}
                                fill
                                sizes="37px"
                                className="object-contain"
                              />
                            </span>
                          </span>
                        )}
                        {item.icon && (
                          <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                            {item.icon === "wallet" && <WalletIcon size={18} />}
                            {item.icon === "shield" && (
                              <ShieldCheckIcon size={18} />
                            )}
                            {item.icon === "tools" && <ToolsIcon size={18} />}
                          </span>
                        )}
                        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                          <span
                            className={
                              item.subtitle
                                ? "text-[16px] font-semibold leading-[24px] text-encre"
                                : "text-[20px] font-semibold leading-[26px] text-encre"
                            }
                          >
                            {item.label}
                          </span>
                          {item.subtitle && (
                            <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                              {item.subtitle}
                            </span>
                          )}
                        </div>
                        <ChevronRightIcon
                          size={16}
                          className="shrink-0 text-encre-70"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bouton bas secondaire Tout voir */}
            <div className="pt-[16px]">
              <Link
                href={subConfig.seeAllHref}
                onClick={handleClose}
                className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors duration-150 ease-out hover:bg-surface"
              >
                <span>{subConfig.seeAllLabel}</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
