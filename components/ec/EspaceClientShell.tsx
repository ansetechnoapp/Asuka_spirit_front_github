"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CLIENT_ORDERS,
  CONNECTED_DEVICES_SUMMARY,
  EC_NAV_GROUPS,
  type EcNavIconKey,
} from "@/data/espace-client";
import { useCart } from "@/components/CartProvider";
import {
  ArrowUpRightIcon,
  AsukaLockup,
  AsukaSpadeIcon,
  BurgerIcon,
  CartIcon,
  CloseIcon,
  CreditCardIcon,
  GeoPinIcon,
  HeadsetIcon,
  HouseIcon,
  PersonIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import {
  BellIcon,
  BoxSeamIcon,
  ChatDotsIcon,
  LaptopIcon,
  LayersIcon,
  LogoutIcon,
  PrivacyEyeIcon,
  ShieldLockIcon,
} from "@/components/ec/EcIcons";

function NavIcon({ icon, size = 18 }: { icon: EcNavIconKey; size?: number }) {
  switch (icon) {
    case "home":
      return <HouseIcon size={size} />;
    case "bell":
      return <BellIcon size={size} />;
    case "cart":
      return <CartIcon size={size} />;
    case "orders":
      return <BoxSeamIcon size={size} />;
    case "card":
      return <CreditCardIcon size={size} />;
    case "laptop":
      return <LaptopIcon size={size} />;
    case "pin":
      return <GeoPinIcon size={size} />;
    case "shield":
      return <ShieldCheckIcon size={size} />;
    case "layers":
      return <LayersIcon size={size} />;
    case "chat":
      return <ChatDotsIcon size={size} />;
    case "headset":
      return <HeadsetIcon size={size} />;
    case "person":
      return <PersonIcon size={size} />;
    case "lock":
      return <ShieldLockIcon size={size} />;
    case "privacy":
      return <PrivacyEyeIcon size={size} />;
  }
}

const MOBILE_TABS = [
  { label: "Accueil", href: "/espace-client", icon: "home" as const },
  {
    label: "Commandes",
    href: "/espace-client/commandes",
    icon: "orders" as const,
  },
  {
    label: "Appareils",
    href: "/espace-client/appareils",
    icon: "laptop" as const,
  },
  { label: "Aide", href: "/espace-client/support", icon: "headset" as const },
  { label: "Compte", href: "/espace-client/profil", icon: "person" as const },
];

interface QuickSearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  href: string;
}

const STATIC_QUICK_ITEMS: QuickSearchEntry[] = [
  {
    id: "q-rec-31",
    title: "REC-2026-031 · Écran FIFA R",
    subtitle: "Réclamation en traitement",
    category: "Réclamation",
    href: "/espace-client/reclamations",
  },
  {
    id: "q-aspay",
    title: "Financement AS Pay · 400.000 XOF",
    subtitle: "Prochaine échéance le 10 nov.",
    category: "Paiement",
    href: "/espace-client/paiements",
  },
  {
    id: "q-assur",
    title: "Garantie FIFA R · Assuk Assur",
    subtitle: "Expire dans 12 jours",
    category: "Garantie",
    href: "/espace-client/assurances",
  },
];

export function EspaceClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lineCount } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setSearchFocused(false);
      }
    }
    function handleOutside(e: MouseEvent) {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, []);

  const quickResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const pool: QuickSearchEntry[] = [
      ...CLIENT_ORDERS.map((o) => ({
        id: `ord-${o.id}`,
        title: `${o.productName} (${o.id})`,
        subtitle: `${o.statusLabel} · ${o.amountFormatted}`,
        category: "Commande",
        href: "/espace-client/commandes",
      })),
      ...CONNECTED_DEVICES_SUMMARY.map((d) => ({
        id: `dev-${d.id}`,
        title: d.name,
        subtitle: `${d.statusLabel} · ${d.lastSeen}`,
        category: "Appareil",
        href: "/espace-client/appareils",
      })),
      ...STATIC_QUICK_ITEMS,
    ];
    return pool
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [searchQuery]);

  function getBadgeCount(
    badgeKey?: "notifications" | "cart" | "claims"
  ): number | null {
    if (badgeKey === "notifications") return 3;
    if (badgeKey === "cart") return lineCount;
    if (badgeKey === "claims") return 1;
    return null;
  }

  function renderSidebarContent(onNavigate?: () => void) {
    return (
      <div className="flex h-full flex-col justify-between gap-[20px] bg-blanc px-[16px] pb-[24px] pt-[28px]">
        <div className="flex flex-col gap-[20px] overflow-y-auto pr-0.5">
          {/* Logo / Marque */}
          <div className="flex items-center justify-between">
            <Link
              href="/espace-client"
              onClick={onNavigate}
              aria-label="ASUKA SPIRIT"
            >
              <AsukaLockup className="h-[33px]" />
            </Link>
            {onNavigate && (
              <button
                type="button"
                onClick={onNavigate}
                aria-label="Fermer le menu"
                className="flex h-[36px] w-[36px] items-center justify-center rounded-full text-encre hover:bg-fond desktop:hidden"
              >
                <CloseIcon size={18} />
              </button>
            )}
          </div>

          {/* 5 Groupes de navigation — Figma 65:1543 */}
          <nav
            aria-label="Navigation espace client"
            className="flex flex-col gap-[14px]"
          >
            {EC_NAV_GROUPS.map((group) => (
              <div key={group.title} className="flex flex-col gap-[2px]">
                <span className="px-[4px] pb-[2px] text-[11px] font-semibold leading-[13.2px] text-gris">
                  {group.title}
                </span>

                {group.items.map((item) => {
                  const isActive =
                    item.href === "/espace-client"
                      ? pathname === "/espace-client"
                      : pathname.startsWith(item.href);
                  const badge = getBadgeCount(item.badgeKey);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className={`flex h-[41px] items-center gap-[12px] rounded-[10px] px-[14px] py-[10px] text-[14px] leading-[21px] transition-colors duration-150 ease-out ${
                        isActive
                          ? "bg-encre font-semibold text-blanc"
                          : "font-normal text-encre-70 hover:bg-surface hover:text-encre"
                      }`}
                    >
                      <span className="shrink-0">
                        <NavIcon icon={item.icon} size={18} />
                      </span>
                      <span className="flex-1 truncate">{item.label}</span>
                      {badge !== null && badge > 0 && (
                        <span
                          className={`inline-flex h-[18px] min-w-[21px] items-center justify-center rounded-full px-[7px] text-[12px] font-semibold leading-[14.4px] ${
                            isActive
                              ? "bg-blanc text-encre"
                              : "bg-[#F73030] text-blanc"
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Carte utilisateur bas de sidebar */}
        <div className="flex items-center gap-[12px] rounded-[14px] bg-fond p-[12px]">
          <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-encre text-[14px] font-semibold text-blanc">
            KM
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
            <span className="truncate text-[14px] font-semibold leading-[21px] text-encre">
              Kofi Mensah
            </span>
            <span className="truncate text-[12px] font-normal leading-[16.8px] text-encre-70">
              Membre depuis 2024
            </span>
          </div>
          <Link
            href="/connexion"
            onClick={onNavigate}
            aria-label="Se déconnecter"
            className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[8px] text-encre-70 transition-colors hover:bg-surface hover:text-encre"
          >
            <LogoutIcon size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-fond text-encre">
      {/* Sidebar Desktop (>= 1200px) — Figma 65:1543 (280px) */}
      <aside className="sticky top-0 hidden h-screen w-[280px] shrink-0 border-r border-ligne/60 bg-blanc desktop:block">
        {renderSidebarContent()}
      </aside>

      {/* Drawer Mobile & Tablette (< 1200px) — MOVE_IN LEFT 250ms EASE_OUT */}
      {drawerOpen && (
        <div
          className="animate-figma-fade fixed inset-0 z-50 flex bg-[#121212]/45 backdrop-blur-[2px] desktop:hidden"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Menu espace client"
        >
          <div
            className="animate-figma-slide-left shadow-figma-elevated h-full w-[320px] max-w-[85vw] bg-blanc"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarContent(() => setDrawerOpen(false))}
          </div>
        </div>
      )}

      {/* Zone principale (Topbar + Contenu) */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar Desktop (>= 1200px) — Figma 65:1685 (h:84px, sticky dashboard) */}
        <header className="sticky top-0 z-30 hidden h-[84px] w-full items-center gap-[16px] border-b border-ligne/60 bg-fond/95 px-[40px] backdrop-blur-sm desktop:flex">
          <div ref={searchBoxRef} className="relative w-[380px]">
            <div className="flex h-[44px] w-full items-center gap-[10px] rounded-full border border-ligne bg-blanc px-[16px] focus-within:border-encre">
              <SearchIcon size={16} className="shrink-0 text-gris" />
              <label htmlFor="ec-topbar-search" className="sr-only">
                Rechercher dans votre espace client
              </label>
              <input
                id="ec-topbar-search"
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder="Une commande, un appareil, une facture…"
                className="w-full bg-transparent text-[14px] leading-[21px] text-encre placeholder:text-gris focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Effacer"
                  onClick={() => setSearchQuery("")}
                  className="text-encre-70 hover:text-encre"
                >
                  <CloseIcon size={14} />
                </button>
              )}
            </div>

            {/* Resultats instantanes Topbar EC */}
            {searchFocused && searchQuery.trim().length > 0 && (
              <div className="animate-figma-dissolve shadow-figma-elevated absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-[16px] border border-ligne bg-blanc p-[8px]">
                {quickResults.length > 0 ? (
                  <div className="flex flex-col gap-[2px]">
                    {quickResults.map((res) => (
                      <Link
                        key={res.id}
                        href={res.href}
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center justify-between gap-2 rounded-[10px] px-[12px] py-[10px] transition-colors hover:bg-fond"
                      >
                        <div className="flex min-w-0 flex-col">
                          <span className="truncate text-[13px] font-semibold text-encre">
                            {res.title}
                          </span>
                          <span className="truncate text-[12px] text-encre-70">
                            {res.subtitle}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full bg-surface px-[10px] py-[3px] text-[11px] font-semibold text-encre-70">
                          {res.category}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="px-3 py-4 text-center text-[13px] text-encre-70">
                    Aucun résultat pour « {searchQuery} ».
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="flex-1" />

          {/* Bell */}
          <Link
            href="/espace-client/notifications"
            aria-label="Notifications"
            className="relative flex h-[44px] w-[44px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre transition-colors hover:border-encre"
          >
            <BellIcon size={18} />
            <span className="absolute right-[10px] top-[9px] h-[9px] w-[9px] rounded-full border-2 border-blanc bg-[#F73030]" />
          </Link>

          {/* Panier EC */}
          <Link
            href="/espace-client/panier"
            aria-label={`Panier (${lineCount})`}
            className="relative flex h-[44px] w-[44px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre transition-colors hover:border-encre"
          >
            <CartIcon size={18} />
            {lineCount > 0 && (
              <span className="absolute right-[10px] top-[9px] h-[9px] w-[9px] rounded-full border-2 border-blanc bg-[#F73030]" />
            )}
          </Link>

          {/* Retour a la boutique */}
          <Link
            href="/boutique"
            className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors duration-150 ease-out hover:bg-surface"
          >
            <ArrowUpRightIcon size={16} />
            <span>Retour à la boutique</span>
          </Link>

          {/* Avatar KM */}
          <Link
            href="/espace-client/profil"
            aria-label="Mon profil"
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-encre text-[14px] font-semibold text-blanc"
          >
            KM
          </Link>
        </header>

        {/* Header Mobile & Tablette (< 1200px) — Figma 65:1720 (h:64px, sticky dashboard) */}
        <header className="sticky top-0 z-30 flex h-[64px] w-full items-center justify-between border-b border-ligne/60 bg-fond/95 px-[20px] backdrop-blur-sm desktop:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Ouvrir le menu espace client"
            className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre"
          >
            <BurgerIcon size={18} />
          </button>

          <Link
            href="/espace-client"
            aria-label="Accueil espace client ASUKA SPIRIT"
            className="flex items-center"
          >
            <AsukaSpadeIcon className="h-[30px] w-[26px]" />
          </Link>

          <Link
            href="/espace-client/notifications"
            aria-label="Notifications"
            className="relative flex h-[44px] w-[44px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre"
          >
            <BellIcon size={18} />
            <span className="absolute right-[10px] top-[9px] h-[9px] w-[9px] rounded-full border-2 border-blanc bg-[#F73030]" />
          </Link>
        </header>

        {/* Contenu principal */}
        <main className="mx-auto flex w-full max-w-[1232px] flex-1 flex-col gap-[20px] px-[20px] pb-[112px] pt-[24px] md:px-[32px] desktop:gap-[28px] desktop:px-[40px] desktop:pb-[56px] desktop:pt-[36px]">
          {children}
        </main>
      </div>

      {/* Barre d'onglets mobile (< 768px) — Figma 65:1747 (390 x 80) */}
      <nav
        aria-label="Navigation rapide mobile"
        className="shadow-figma-bar-top fixed inset-x-0 bottom-0 z-30 flex h-[80px] items-start justify-around border-t border-ligne bg-blanc/95 px-[12px] pb-[22px] pt-[10px] backdrop-blur-md md:hidden"
      >
        {MOBILE_TABS.map((tab) => {
          const isActive =
            tab.href === "/espace-client"
              ? pathname === "/espace-client"
              : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-[4px] px-[8px] py-[6px] ${
                isActive ? "text-encre" : "text-gris"
              }`}
            >
              <NavIcon icon={tab.icon} size={20} />
              <span
                className={`text-[12px] leading-[14.4px] ${
                  isActive ? "font-semibold" : "font-normal"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
