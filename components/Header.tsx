"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatXof, NAV_ITEMS } from "@/data/boutique";
import { useCart } from "@/components/CartProvider";
import { MegaMenu, type MegaMenuCategory } from "@/components/MegaMenu";
import { SearchOverlay } from "@/components/SearchOverlay";
import { MobileMenu } from "@/components/MobileMenu";
import {
  AsukaSpadeIcon,
  BurgerIcon,
  CartIcon,
  ChevronDownIcon,
  CloseIcon,
  MinusIcon,
  PersonIcon,
  PlusIcon,
  SearchIcon,
} from "@/components/Icons";

const MEGA_MENU_CATEGORIES: ReadonlySet<string> = new Set([
  "Ordinateurs",
  "Lunettes",
  "Montres",
]);

export interface HeaderProps {
  /**
   * Par défaut (false), la navbar défile naturellement vers le haut avec la page
   * (conforme aux maquettes Figma Boutique, Fiches produits, Tunnel et Pages vitrine).
   * Passer sticky={true} uniquement pour la page Accueil où la navbar reste fixée en haut.
   */
  sticky?: boolean;
}

export function Header({ sticky = false }: HeaderProps) {
  const { items, lineCount, totalAmount, updateQuantity } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] =
    useState<MegaMenuCategory | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  const badgeText = String(lineCount).padStart(2, "0");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setActiveMegaMenu(null);
        setOpenDropdown(null);
        setCartOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function openSearch() {
    setActiveMegaMenu(null);
    setOpenDropdown(null);
    setCartOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(true);
  }

  function toggleMegaMenu(cat: MegaMenuCategory) {
    setSearchOpen(false);
    setOpenDropdown(null);
    setCartOpen(false);
    setActiveMegaMenu((prev) => (prev === cat ? null : cat));
  }

  return (
    <>
      {/* Header Desktop (>= 1200px) — relative par défaut, sticky uniquement si sticky={true} (Accueil) */}
      <div
        className={`${
          sticky ? "sticky top-0" : "relative"
        } z-40 hidden w-full desktop:block`}
      >
        <header
          className={`relative z-20 h-[71px] w-full border-b border-[#E9E9E9] backdrop-blur-[2px] backdrop-saturate-150 transition-colors ${
            activeMegaMenu ? "bg-blanc" : "bg-[#F8F8F8]/80"
          }`}
        >
          <div className="mx-auto flex h-full w-full max-w-[1512px] items-center justify-between px-10 xl:px-[90px]">
            <Link
              href="/boutique"
              onClick={() => setActiveMegaMenu(null)}
              aria-label="Accueil ASUKA SPIRIT"
              className="flex shrink-0 items-center transition-opacity duration-300 hover:opacity-75"
            >
              <AsukaSpadeIcon className="h-[25px] w-[22px]" />
            </Link>

            <nav
              aria-label="Navigation principale"
              className="flex items-center gap-6 xl:gap-9"
            >
              {NAV_ITEMS.map((item) => {
                // Items avec Méga-menu Figma (Ordinateurs, Lunettes, Montres)
                if (MEGA_MENU_CATEGORIES.has(item.label)) {
                  const cat = item.label as MegaMenuCategory;
                  const isActive = activeMegaMenu === cat;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => toggleMegaMenu(cat)}
                      className={`text-[14px] leading-[17.066px] transition-colors duration-200 ${
                        isActive
                          ? "font-semibold text-encre"
                          : "font-normal text-encre-70 hover:text-encre"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                }

                // Items avec sous-menu simple (Services, Programmes)
                if (item.subItems && item.subItems.length > 0) {
                  const isOpen = openDropdown === item.label;
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => {
                        setActiveMegaMenu(null);
                        setOpenDropdown(item.label);
                      }}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMegaMenu(null);
                          setOpenDropdown(isOpen ? null : item.label);
                        }}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1 text-[14px] font-normal leading-[17.066px] text-encre-70 transition-colors duration-200 hover:text-encre"
                      >
                        <span>{item.label}</span>
                        {item.hasChevron && (
                          <ChevronDownIcon
                            size={14}
                            className={`transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        )}
                      </button>

                      {isOpen && (
                        <div className="animate-figma-dissolve absolute left-0 top-full pt-3">
                          <div className="shadow-figma-elevated min-w-[210px] rounded-[16px] border border-[#E9E9E9] bg-blanc p-2">
                            {item.subItems.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="block rounded-[10px] px-3 py-2 text-[14px] font-normal text-encre-70 transition-colors hover:bg-fond hover:text-encre"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                // Liens directs (Moniteurs, Accessoires, Nous, Actualités)
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setActiveMegaMenu(null)}
                    className="text-[14px] font-normal leading-[17.066px] text-encre-70 transition-colors duration-200 hover:text-encre"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions droite : Recherche, Mon compte, Mini-panier */}
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Ouvrir la recherche"
                className="flex items-center justify-center text-encre transition-opacity hover:opacity-75"
              >
                <SearchIcon size={18} />
              </button>

              <Link
                href="/connexion"
                onClick={() => setActiveMegaMenu(null)}
                aria-label="Mon compte"
                className="flex items-center justify-center text-encre transition-opacity hover:opacity-75"
              >
                <PersonIcon size={20} />
              </Link>

              {/* Icône panier + Overlay / Mini-panier (Figma 1:4762, 398x524) */}
              <div
                className="relative"
                onMouseEnter={() => {
                  setActiveMegaMenu(null);
                  setCartOpen(true);
                }}
                onMouseLeave={() => setCartOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveMegaMenu(null);
                    setCartOpen((prev) => !prev);
                  }}
                  aria-label={`Panier, ${lineCount} articles`}
                  aria-expanded={cartOpen}
                  className="relative flex h-[31px] w-[30px] items-end justify-start text-encre transition-opacity hover:opacity-75"
                >
                  <CartIcon size={20} />
                  {lineCount > 0 && (
                    <span className="absolute right-0 top-0 flex h-[16px] min-w-[20px] items-center justify-center rounded-full bg-[#F73030] px-1 text-[10px] font-semibold leading-[12.19px] text-blanc">
                      {badgeText}
                    </span>
                  )}
                </button>

                {cartOpen && (
                  <div className="animate-figma-dissolve absolute right-0 top-full w-[398px] pt-[20px]">
                    <div className="shadow-figma-elevated flex flex-col gap-[24px] rounded-b-[24px] border border-t-0 border-[#E9E9E9] bg-blanc p-[24px]">
                      {items.length > 0 ? (
                        <>
                          <div className="flex max-h-[340px] flex-col gap-[16px] overflow-y-auto pr-1">
                            {items.map((item, idx) => (
                              <React.Fragment
                                key={`${item.productId}-${item.variant}`}
                              >
                                <div className="flex items-center justify-between gap-[16px]">
                                  <Link
                                    href={`/boutique/${item.slug}`}
                                    onClick={() => setCartOpen(false)}
                                    className="flex min-w-0 flex-1 items-center gap-[10px]"
                                  >
                                    <div className="relative h-[64px] w-[64px] shrink-0">
                                      <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        sizes="64px"
                                        className="object-contain"
                                      />
                                    </div>
                                    <div className="flex min-w-0 flex-col gap-[4px]">
                                      <span className="truncate text-[18px] font-light leading-[22px] text-encre">
                                        {item.name}
                                      </span>
                                      <span className="text-[14px] font-normal leading-[17.1px] text-encre">
                                        {formatXof(
                                          item.priceValue * item.quantity
                                        )}
                                      </span>
                                    </div>
                                  </Link>

                                  <div className="inline-flex h-[44px] shrink-0 items-center gap-[10px] rounded-full border border-ligne bg-blanc p-[4px]">
                                    <button
                                      type="button"
                                      aria-label={`Diminuer la quantité de ${item.name}`}
                                      onClick={() =>
                                        updateQuantity(
                                          item.productId,
                                          item.variant,
                                          item.quantity - 1
                                        )
                                      }
                                      className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-ligne text-encre transition-colors hover:border-encre"
                                    >
                                      <MinusIcon size={12} />
                                    </button>
                                    <span className="min-w-[18px] text-center text-[14px] font-semibold text-encre">
                                      {String(item.quantity).padStart(2, "0")}
                                    </span>
                                    <button
                                      type="button"
                                      aria-label={`Augmenter la quantité de ${item.name}`}
                                      onClick={() =>
                                        updateQuantity(
                                          item.productId,
                                          item.variant,
                                          item.quantity + 1
                                        )
                                      }
                                      className="flex h-[32px] w-[32px] items-center justify-center rounded-full border border-ligne text-encre transition-colors hover:border-encre"
                                    >
                                      <PlusIcon size={12} />
                                    </button>
                                  </div>
                                </div>
                                {idx < items.length - 1 && (
                                  <hr className="border-t border-[#E9E9E9]" />
                                )}
                              </React.Fragment>
                            ))}
                          </div>

                          <div className="flex flex-col gap-[16px] border-t border-[#E9E9E9] pt-[16px]">
                            <div className="flex items-center justify-between text-[16px]">
                              <span className="font-normal text-encre-70">
                                TOTAL :
                              </span>
                              <span className="font-semibold text-encre">
                                {formatXof(totalAmount)}
                              </span>
                            </div>

                            <div className="flex items-center gap-[12px]">
                              <Link
                                href="/panier"
                                onClick={() => setCartOpen(false)}
                                className="inline-flex h-[44px] flex-1 items-center justify-center rounded-[12px] border border-encre bg-blanc px-[14px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
                              >
                                Voir mon panier
                              </Link>
                              <Link
                                href="/paiement"
                                onClick={() => setCartOpen(false)}
                                className="inline-flex h-[44px] flex-1 items-center justify-center rounded-[12px] bg-encre px-[14px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
                              >
                                Commander
                              </Link>
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center gap-3 py-6 text-center">
                          <p className="text-[14px] text-encre-70">
                            Votre panier est vide.
                          </p>
                          <Link
                            href="/boutique"
                            onClick={() => setCartOpen(false)}
                            className="inline-flex h-[40px] items-center justify-center rounded-[10px] bg-encre px-4 text-[13px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
                          >
                            Découvrir la boutique
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Méga-menu Desktop (ancré exactement sous le header) */}
        {activeMegaMenu && (
          <MegaMenu
            category={activeMegaMenu}
            onClose={() => setActiveMegaMenu(null)}
          />
        )}
      </div>

      {/* Header Mobile & Tablette (< 1200px) — Figma 66:10249 (h:64px, pad:0/16/0/20) */}
      <header
        className={`${
          sticky ? "sticky top-0" : "relative"
        } z-40 flex h-[64px] w-full items-center justify-between border-b border-[#D9D9D9] bg-[#F8F8F8]/80 pl-[20px] pr-[16px] backdrop-blur-md desktop:hidden`}
      >
        <Link
          href="/boutique"
          aria-label="Accueil ASUKA SPIRIT"
          className="flex shrink-0 items-center"
        >
          <AsukaSpadeIcon className="h-[25px] w-[22px]" />
        </Link>

        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Ouvrir la recherche"
            className="flex h-[40px] w-[40px] items-center justify-center text-encre"
          >
            <SearchIcon size={20} />
          </button>

          <Link
            href="/connexion"
            aria-label="Mon compte"
            className="flex h-[40px] w-[40px] items-center justify-center text-encre"
          >
            <PersonIcon size={20} />
          </Link>

          <Link
            href="/panier"
            aria-label={`Panier, ${lineCount} articles`}
            className="relative flex h-[40px] w-[40px] items-center justify-center text-encre"
          >
            <span className="relative flex h-[31px] w-[30px] items-end justify-start">
              <CartIcon size={18} />
              {lineCount > 0 && (
                <span className="absolute right-0 top-0 flex h-[16px] min-w-[20px] items-center justify-center rounded-full bg-[#F73030] px-1 text-[10px] font-semibold leading-[12.19px] text-blanc">
                  {badgeText}
                </span>
              )}
            </span>
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-[40px] w-[40px] items-center justify-center text-encre"
          >
            {mobileMenuOpen ? (
              <CloseIcon size={20} />
            ) : (
              <BurgerIcon size={20} />
            )}
          </button>
        </div>
      </header>

      {/* Overlay / Recherche (Desktop + Mobile) */}
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Menu mobile / Site (Figma 66:10283) */}
      <MobileMenu
        open={mobileMenuOpen}
        lineCount={lineCount}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
}
