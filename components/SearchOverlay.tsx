"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "@/data/boutique";
import { Product3DPreview } from "@/components/Product3DPreview";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  AsukaSpadeIcon,
  ChevronRightIcon,
  ClockHistoryIcon,
  PersonIcon,
  SearchIcon,
  ToolsIcon,
  TruckIcon,
  WalletIcon,
} from "@/components/Icons";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const RECENT_SEARCHES = ["AS WATCH 3", "chargeur FIFA R", "AS Pay"];

const SUGGESTIONS = [
  "revo corp 5",
  "revo free",
  "revo corp moniteur",
  "réparation écran",
];

const SHORTCUTS = [
  { label: "Suivre ma commande", href: "/suivi", icon: "truck" as const },
  { label: "Payer avec AS Pay", href: "/as-pay", icon: "wallet" as const },
  {
    label: "Faire réparer un appareil",
    href: "/services#docteur-asuka",
    icon: "tools" as const,
  },
  { label: "Mon espace client", href: "/connexion", icon: "person" as const },
];

const PRODUCT_SUBTITLES: Record<string, string> = {
  "revo-corp-5": "Gamme REVO CORP · Ordinateur de bureau",
  "fifa-r": "Gamme REVO Free · Portable",
  "chango-r": "Gamme REVO Free · Portable pro",
  "shaka-x4": "Gamme AS GLASS · Lunettes connectées",
  "as-watch-1": "Gamme AS WATCH · Montre connectée",
  "as-watch-2": "Gamme AS WATCH · Montre connectée",
  "as-watch-3": "Gamme AS WATCH · Montre connectée",
};

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(id);
  }, [open]);

  const matchedProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return PRODUCTS.slice(0, 3);
    }
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.gammeLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  if (!open) return null;

  const targetBoutiqueUrl = query.trim()
    ? `/boutique?q=${encodeURIComponent(query.trim())}`
    : "/boutique";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onClose();
    router.push(targetBoutiqueUrl);
  }

  return (
    <div
      className="animate-figma-fade fixed inset-0 z-50 flex flex-col bg-blanc md:bg-[#212121]/35 md:backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Recherche ASUKA SPIRIT"
    >
      {/* Panneau de recherche — Mobile plein ecran (72:17652) / Desktop & Tablette 72:17542 */}
      <div
        className="animate-figma-dissolve md:shadow-figma-elevated flex h-full w-full flex-col overflow-y-auto bg-blanc px-[16px] pb-[32px] pt-[12px] md:h-auto md:max-h-[90vh] md:rounded-b-[28px] md:px-[40px] md:pb-[32px] md:pt-[18px] desktop:rounded-b-[32px] desktop:pb-[40px] desktop:pt-[20px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex w-full max-w-[1512px] flex-col gap-[20px] md:gap-[24px] desktop:gap-[32px] desktop:px-10 xl:px-[98px]">
          {/* Ligne de recherche */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-[12px] desktop:gap-[20px]"
          >
            {/* Retour Mobile (72:17654) */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la recherche"
              className="flex h-[36px] w-[36px] shrink-0 items-center justify-center text-encre md:hidden"
            >
              <ArrowLeftIcon size={20} />
            </button>

            <Link
              href="/boutique"
              onClick={onClose}
              aria-label="ASUKA SPIRIT"
              className="hidden shrink-0 items-center desktop:flex"
            >
              <AsukaSpadeIcon className="h-[23px] w-[20px]" />
            </Link>

            <div className="flex h-[50px] flex-1 items-center gap-[10px] rounded-full border border-encre bg-fond px-[14px] md:h-[54px] md:px-[18px] desktop:h-[60px] desktop:px-[20px]">
              <SearchIcon size={18} className="shrink-0 text-encre" />
              <label htmlFor="asuka-global-search" className="sr-only">
                Rechercher sur ASUKA SPIRIT
              </label>
              <input
                ref={inputRef}
                id="asuka-global-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un produit, une gamme..."
                className="w-full bg-transparent text-[16px] font-semibold leading-[24px] text-encre placeholder:font-normal placeholder:text-gris focus:outline-none desktop:text-[20px] desktop:leading-[26px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="shrink-0 text-[12px] font-semibold text-encre-70 hover:text-encre"
                >
                  Effacer
                </button>
              )}
              <span className="hidden shrink-0 text-[12px] font-normal leading-[16.8px] text-encre-70 desktop:inline">
                Entrée pour tout voir
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="hidden shrink-0 text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70 md:inline-block"
            >
              Fermer
            </button>
          </form>

          {/* Resultats 3 colonnes Desktop / Empiles Mobile */}
          <div className="grid grid-cols-1 gap-[24px] px-[4px] md:px-0 desktop:grid-cols-[300px_minmax(0,1fr)_340px] desktop:gap-[48px]">
            {/* Colonne 1 : Recherches recentes + Suggestions */}
            <div className="flex flex-col gap-[14px]">
              <span className="text-[11px] font-semibold leading-[13.2px] text-encre-70">
                <span className="hidden md:inline">Recherches récentes</span>
                <span className="md:hidden">Récentes</span>
              </span>

              <div className="flex flex-wrap gap-[8px]">
                {RECENT_SEARCHES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setQuery(item)}
                    className="inline-flex items-center gap-[8px] rounded-full bg-fond px-[14px] py-[8px] text-[14px] font-normal leading-[21px] text-encre transition-colors hover:bg-surface"
                  >
                    <ClockHistoryIcon
                      size={14}
                      className="shrink-0 text-encre-70"
                    />
                    <span>{item}</span>
                  </button>
                ))}
              </div>

              <span className="mt-2 hidden text-[11px] font-semibold leading-[13.2px] text-encre-70 md:inline">
                Suggestions
              </span>

              <div className="hidden flex-col gap-[4px] md:flex">
                {SUGGESTIONS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setQuery(item)}
                    className="flex items-center gap-[10px] rounded-[8px] py-[4px] text-left text-[16px] font-normal leading-[24px] text-encre transition-opacity hover:opacity-70"
                  >
                    <SearchIcon size={14} className="shrink-0 text-encre-70" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Colonne 2 : Produits avec Produit 3D */}
            <div className="flex flex-col gap-[10px]">
              <span className="text-[11px] font-semibold leading-[13.2px] text-encre-70">
                Produits
              </span>

              {matchedProducts.length > 0 ? (
                <div className="flex flex-col gap-[8px]">
                  {matchedProducts.map((product, idx) => (
                    <Link
                      key={product.id}
                      href={`/boutique/${product.slug}`}
                      onClick={onClose}
                      className={`group flex items-center gap-[12px] rounded-[16px] p-[8px] transition-colors md:gap-[16px] md:p-[12px] ${
                        idx === 0
                          ? "bg-fond/70 hover:bg-surface/70 md:bg-fond"
                          : "bg-blanc hover:bg-fond"
                      }`}
                    >
                      <div className="relative flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[8px] bg-fond md:h-[72px] md:w-[72px]">
                        <Product3DPreview
                          src={product.image}
                          alt={product.name}
                          sizes="64px"
                          className="h-full w-full"
                          imageWrapperClassName="h-[80%] w-[80%]"
                          shadowClassName="bottom-1 h-[4px] w-[52%] blur-[2px]"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col gap-[2px] md:gap-[4px]">
                        <span className="truncate text-[16px] font-normal leading-[24px] text-encre">
                          {product.name}
                        </span>
                        <span className="hidden truncate text-[14px] font-normal leading-[21px] text-encre-70 md:block">
                          {PRODUCT_SUBTITLES[product.id] ?? product.description}
                        </span>
                        <span className="text-[14px] font-normal leading-[21px] text-encre-70 md:hidden">
                          {product.priceFormatted}
                        </span>
                      </div>

                      <div className="hidden shrink-0 items-center gap-[12px] md:flex">
                        <span className="whitespace-nowrap text-[16px] font-semibold leading-[24px] text-encre">
                          {product.priceFormatted}
                        </span>
                        <ArrowUpRightIcon
                          size={16}
                          className="text-encre transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-[16px] bg-fond p-6 text-center">
                  <p className="text-[14px] text-encre-70">
                    Aucun produit trouvé pour « {query} ».
                  </p>
                </div>
              )}
            </div>

            {/* Colonne 3 : Raccourcis (340px, bg:#F8F8F8, r:24px, p:24px) */}
            <div className="flex flex-col gap-[8px] rounded-[20px] bg-fond p-[18px] md:rounded-[24px] md:p-[24px]">
              <span className="text-[11px] font-semibold leading-[13.2px] text-encre-70">
                Raccourcis
              </span>

              <div className="flex flex-col gap-[4px]">
                {SHORTCUTS.map((sc) => (
                  <Link
                    key={sc.label}
                    href={sc.href}
                    onClick={onClose}
                    className="group flex items-center gap-[12px] py-[6px] transition-opacity hover:opacity-75"
                  >
                    <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-encre">
                      {sc.icon === "truck" && <TruckIcon size={18} />}
                      {sc.icon === "wallet" && <WalletIcon size={18} />}
                      {sc.icon === "tools" && <ToolsIcon size={18} />}
                      {sc.icon === "person" && <PersonIcon size={18} />}
                    </span>
                    <span className="flex-1 text-[14px] font-semibold leading-[21px] text-encre">
                      {sc.label}
                    </span>
                    <ChevronRightIcon
                      size={14}
                      className="shrink-0 text-encre-70"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Pied du panneau : Voir tous les resultats */}
          <div className="flex justify-center pt-1">
            <Link
              href={targetBoutiqueUrl}
              onClick={onClose}
              className="inline-flex items-center gap-[10px] text-[16px] font-semibold leading-[24px] text-encre transition-opacity hover:opacity-70"
            >
              <span>
                {query.trim()
                  ? `Voir les résultats pour « ${query.trim()} »`
                  : "Voir toute la boutique (7)"}
              </span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
