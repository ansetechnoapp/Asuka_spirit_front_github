"use client";

import React, { useEffect, useRef, useState } from "react";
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

// Cartes de déplacement PNG (raster, requises par Blink/Chromium dans <feImage> pour backdrop-filter)
// Courbure optique Liquid Glass Figma : biseaux miroir lisses 1:1 haut/bas (~15px) + douce loupe centrale
const LIQUID_GLASS_DESKTOP_MAP_PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAABHCAYAAAAgPea8AAAA4klEQVR42o3TKzAGQBiF4RNkWZZlWVZVVRQZd6/7EEVVVWVZlmVZFo4/vjO7M4SnnPDt7tnd8EMtfFMLX9TCJ7XwQS28Uwtv1MIrtfBCLTxTC0/UwiO18EAtXFELp9TCAbWwR20S7FObzDikFo4X5Uo4oxagFi6phWtq4YbaJLil9p9gmDEsO2zsgtrkLMNph2sYCjqiNun072CYMQTDssPGzqlNTjsUNHR6Ry3cU5s83CEYZgzXcEJt8nB3qYUdamGbWtha/GgJm9TCBrWwTi2sLX60hFVqYYVaWKYWlhblyi945cR355vawwAAAABJRU5ErkJggg==";

const LIQUID_GLASS_MOBILE_MAP_PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAABACAYAAAA9ONYEAAAAyklEQVR42q3SKzAFUBSF4VV0Xdd1XZZlVcN4/57Dbaosy7qu67quLDf+M+fMEISvrLD3njU7fFMLX9TCJ7XwQS28Uwtv1MIrtfBCLTxTC0/UwiO1cE8tXFILJ9TCAbWwT20SHFILR9TCKbVwTm1y2DW1cEMt3FILd9T+Egwzhi1X1ALUwgW1cEZtUvLx8pVk0tjvwTBj2PIfrQ+NDS+1oDYJHqhNSh4OG15qj1rYpRZ2qIVtamGLWtikFjaohXVqYY1aWKUWVpavJD92YX6fHjVIMAAAAABJRU5ErkJggg==";

export interface HeaderProps {
  /**
   * Par défaut (true), la navbar reste fixée en haut (sticky) avec effet Glass
   * sur toutes les pages partageant le header de la maquette Accueil (Figma 1:231 / 1:4970).
   * Passer sticky={false} uniquement si une page doit laisser défiler le header.
   */
  sticky?: boolean;
}

export function Header({ sticky = true }: HeaderProps) {
  const { items, lineCount, totalAmount, updateQuantity } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] =
    useState<MegaMenuCategory | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const cartOpenTimerRef = useRef<number | null>(null);
  const cartCloseTimerRef = useRef<number | null>(null);

  const badgeText = String(lineCount).padStart(2, "0");

  function clearCartTimers() {
    if (cartOpenTimerRef.current !== null) {
      window.clearTimeout(cartOpenTimerRef.current);
      cartOpenTimerRef.current = null;
    }
    if (cartCloseTimerRef.current !== null) {
      window.clearTimeout(cartCloseTimerRef.current);
      cartCloseTimerRef.current = null;
    }
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        clearCartTimers();
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setActiveMegaMenu(null);
        setOpenDropdown(null);
        setCartOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearCartTimers();
    };
  }, []);

  function openSearch() {
    clearCartTimers();
    setActiveMegaMenu(null);
    setOpenDropdown(null);
    setCartOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(true);
  }

  function toggleMegaMenu(cat: MegaMenuCategory) {
    clearCartTimers();
    setSearchOpen(false);
    setOpenDropdown(null);
    setCartOpen(false);
    setActiveMegaMenu((prev) => (prev === cat ? null : cat));
  }

  function handleCartMouseEnter() {
    if (cartCloseTimerRef.current !== null) {
      window.clearTimeout(cartCloseTimerRef.current);
      cartCloseTimerRef.current = null;
    }
    if (cartOpen) return;
    if (cartOpenTimerRef.current !== null) {
      window.clearTimeout(cartOpenTimerRef.current);
    }
    // Délai Figma exact avant ouverture Overlay / Mini-panier : 150ms (1:231)
    cartOpenTimerRef.current = window.setTimeout(() => {
      setActiveMegaMenu(null);
      setOpenDropdown(null);
      setCartOpen(true);
      cartOpenTimerRef.current = null;
    }, 150);
  }

  function handleCartMouseLeave() {
    if (cartOpenTimerRef.current !== null) {
      window.clearTimeout(cartOpenTimerRef.current);
      cartOpenTimerRef.current = null;
    }
    cartCloseTimerRef.current = window.setTimeout(() => {
      setCartOpen(false);
      cartCloseTimerRef.current = null;
    }, 120);
  }

  return (
    <>
      {/* Filtres SVG Liquid Glass Figma : réfraction optique par biseau miroir + dispersion chromatique RGB subtile */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      >
        <defs>
          {/* Desktop (h = 71px) */}
          <filter
            id="asuka-liquid-glass"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="1.1"
              edgeMode="duplicate"
              result="blurred"
            />
            <feImage
              href={LIQUID_GLASS_DESKTOP_MAP_PNG}
              x="0"
              y="0"
              width="4096"
              height="71"
              preserveAspectRatio="none"
              result="dispMap"
            />

            {/* Canal Rouge (dispersion minimale) */}
            <feDisplacementMap
              in="blurred"
              in2="dispMap"
              scale="54"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispR"
            />
            <feColorMatrix
              in="dispR"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="onlyR"
            />

            {/* Canal Vert (référence) */}
            <feDisplacementMap
              in="blurred"
              in2="dispMap"
              scale="62"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispG"
            />
            <feColorMatrix
              in="dispG"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="onlyG"
            />

            {/* Canal Bleu (dispersion maximale) */}
            <feDisplacementMap
              in="blurred"
              in2="dispMap"
              scale="70"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispB"
            />
            <feColorMatrix
              in="dispB"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="onlyB"
            />

            <feBlend in="onlyR" in2="onlyG" mode="screen" result="rg" />
            <feBlend in="rg" in2="onlyB" mode="screen" />
          </filter>

          {/* Mobile (h = 64px) */}
          <filter
            id="asuka-liquid-glass-mobile"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="1.1"
              edgeMode="duplicate"
              result="blurred"
            />
            <feImage
              href={LIQUID_GLASS_MOBILE_MAP_PNG}
              x="0"
              y="0"
              width="2048"
              height="64"
              preserveAspectRatio="none"
              result="dispMap"
            />

            <feDisplacementMap
              in="blurred"
              in2="dispMap"
              scale="49"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispR"
            />
            <feColorMatrix
              in="dispR"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="onlyR"
            />

            <feDisplacementMap
              in="blurred"
              in2="dispMap"
              scale="56"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispG"
            />
            <feColorMatrix
              in="dispG"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="onlyG"
            />

            <feDisplacementMap
              in="blurred"
              in2="dispMap"
              scale="63"
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispB"
            />
            <feColorMatrix
              in="dispB"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="onlyB"
            />

            <feBlend in="onlyR" in2="onlyG" mode="screen" result="rg" />
            <feBlend in="rg" in2="onlyB" mode="screen" />
          </filter>
        </defs>
      </svg>

      {/* Header Desktop (>= 1200px) — Sticky + effet Liquid Glass Figma (1:4970 / 1:231) */}
      <div
        className={`${
          sticky ? "sticky top-0" : "relative"
        } z-40 hidden w-full desktop:block`}
      >
        <header
          className={`relative z-20 h-[71px] w-full border-b border-[#E9E9E9] transition-colors duration-200 ease-out ${
            activeMegaMenu
              ? "bg-blanc/95 backdrop-blur-md"
              : "asuka-liquid-glass bg-[#F8F8F8]/75"
          }`}
        >
          <div className="mx-auto flex h-full w-full max-w-[1512px] items-center justify-between px-10 xl:px-[90px]">
            <Link
              href="/"
              onClick={() => setActiveMegaMenu(null)}
              aria-label="Accueil ASUKA SPIRIT"
              className="flex shrink-0 items-center transition-opacity duration-300 ease-linear hover:opacity-75"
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
                      className={`text-[14px] leading-[17.066px] transition-colors duration-200 ease-out ${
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
                        className="inline-flex items-center gap-1 text-[14px] font-normal leading-[17.066px] text-encre-70 transition-colors duration-200 ease-out hover:text-encre"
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
                    className="text-[14px] font-normal leading-[17.066px] text-encre-70 transition-colors duration-200 ease-out hover:text-encre"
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
                className="flex items-center justify-center text-encre transition-opacity duration-200 ease-out hover:opacity-75"
              >
                <SearchIcon size={18} />
              </button>

              <Link
                href="/connexion"
                onClick={() => setActiveMegaMenu(null)}
                aria-label="Mon compte"
                className="flex items-center justify-center text-encre transition-opacity duration-200 ease-out hover:opacity-75"
              >
                <PersonIcon size={20} />
              </Link>

              {/* Icône panier + Overlay / Mini-panier (Figma 1:4762, 398x524, MOUSE_ENTER delay 150ms + DISSOLVE 200ms EASE_OUT) */}
              <div
                className="relative"
                onMouseEnter={handleCartMouseEnter}
                onMouseLeave={handleCartMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => {
                    clearCartTimers();
                    setActiveMegaMenu(null);
                    setOpenDropdown(null);
                    setCartOpen((prev) => !prev);
                  }}
                  aria-label={`Panier, ${lineCount} articles`}
                  aria-expanded={cartOpen}
                  className="relative flex h-[31px] w-[30px] items-center justify-start pl-[6px] text-encre transition-opacity duration-200 ease-out hover:opacity-75"
                >
                  <CartIcon size={18} />
                  {lineCount > 0 && (
                    <span className="absolute right-0 top-0 flex h-[16px] min-w-[20px] items-center justify-center rounded-full bg-[#F73030] px-[3px] text-[10px] font-semibold leading-[12px] text-blanc">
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

        {/* Méga-menu Desktop (ancré exactement sous le header, key réinitialise l'état & rejoue l'animation Dissolve au changement d'onglet) */}
        {activeMegaMenu && (
          <MegaMenu
            key={activeMegaMenu}
            category={activeMegaMenu}
            onClose={() => setActiveMegaMenu(null)}
          />
        )}
      </div>

      {/* Header Mobile & Tablette (< 1200px) — Figma 66:10249 (h:64px, pad:0/16/0/20, sticky + Liquid Glass comme Accueil) */}
      <header
        className={`${
          sticky ? "sticky top-0" : "relative"
        } asuka-liquid-glass-mobile z-40 flex h-[64px] w-full items-center justify-between border-b border-[#E9E9E9] bg-[#F8F8F8]/75 pl-[20px] pr-[16px] desktop:hidden`}
      >
        <Link
          href="/"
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
            <span className="relative flex h-[31px] w-[30px] items-center justify-start pl-[6px]">
              <CartIcon size={18} />
              {lineCount > 0 && (
                <span className="absolute right-0 top-0 flex h-[16px] min-w-[20px] items-center justify-center rounded-full bg-[#F73030] px-[3px] text-[10px] font-semibold leading-[12px] text-blanc">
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
