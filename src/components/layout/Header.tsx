"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CATALOG_PRODUCTS, formatXOF, useCart } from "@/context/CartContext";
import { Product3DViewer } from "@/components/ui/Product3DViewer";
import { AddToCartButton, SpadeIcon } from "@/components/ui/AsukaUI";

type MegaMenuKey = "ordinateurs" | "lunettes" | "montres";
type OverlayState = MegaMenuKey | "search" | "cart" | "mobile" | null;

const navigation: { label: string; href: string; menuKey?: MegaMenuKey; mobileChevron?: boolean }[] = [
  { label: "Ordinateurs", href: "#ordinateurs", menuKey: "ordinateurs", mobileChevron: true },
  { label: "Lunettes", href: "#lunettes", menuKey: "lunettes", mobileChevron: true },
  { label: "Montres", href: "#montres", menuKey: "montres", mobileChevron: true },
  { label: "Moniteurs", href: "#moniteurs" },
  { label: "Accessoires", href: "#produits" },
  { label: "Services", href: "#services", mobileChevron: true },
  { label: "Programmes", href: "#faq" },
  { label: "Nous", href: "#footer" },
  { label: "Actualités", href: "#cta" },
];

const navigationTriggerClassName =
  "cursor-pointer whitespace-nowrap text-[13px] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222]";

const GLASS_SETTINGS = {
  lightAngle: -45,
  lightIntensity: 60,
  refraction: 80,
  depth: 40,
  dispersion: 80,
  frost: 0,
  splay: 0,
} as const;

const GLASS_SURFACE_OPACITY = 0.6;

const GLASS_FILTER = {
  displacementScale: GLASS_SETTINGS.refraction * 0.4,
  depthMapContrast: 1 + GLASS_SETTINGS.depth / 100,
  depthMapIntercept: 0.5 - (1 + GLASS_SETTINGS.depth / 100) * 0.5,
  channelOffset: GLASS_SETTINGS.dispersion * 0.01,
  opticalSoftness: 1.2,
  frostDeviation: GLASS_SETTINGS.frost * 0.025,
  splayRadius: GLASS_SETTINGS.splay * 0.02,
  noiseFrequency: 0.004,
} as const;

const megaMenuData: Record<
  MegaMenuKey,
  {
    columns: { title: string; items: { label: string; productId?: string; href: string }[] }[];
    featuredId: string;
    gradient: string;
    tagline: string;
    price: string;
  }
> = {
  ordinateurs: {
    columns: [
      {
        title: "REVO CORP",
        items: [
          { label: "REVO CORP 1", href: "#moniteurs" },
          { label: "REVO CORP 2", href: "#moniteurs" },
          { label: "REVO CORP 3", href: "#moniteurs" },
          { label: "REVO CORP 4", href: "#moniteurs" },
          { label: "REVO CORP 5", productId: "revo-corp-5", href: "#moniteurs" },
        ],
      },
      {
        title: "REVO FREE",
        items: [
          { label: "FIFA R", productId: "fifa-r", href: "#ordinateurs" },
          { label: "CHANGO R", productId: "chango-r", href: "#ordinateurs" },
        ],
      },
    ],
    featuredId: "revo-corp-5",
    gradient: "/images/gradients/ciel.png",
    tagline: "L’ordinateur de bureau réinventé",
    price: "500.000 XOF",
  },
  lunettes: {
    columns: [
      {
        title: "AS GLASS",
        items: [
          { label: "SHAKA X4", productId: "shaka-x4", href: "#lunettes" },
          { label: "AVIATOR", href: "#lunettes" },
          { label: "ALPHA", href: "#lunettes" },
        ],
      },
    ],
    featuredId: "shaka-x4",
    gradient: "/images/gradients/lilas-orange.png",
    tagline: "L’avenir se porte sur le nez",
    price: "200.000 XOF",
  },
  montres: {
    columns: [
      {
        title: "AS WATCH",
        items: [
          { label: "AS WATCH 1", productId: "as-watch-1", href: "#montres" },
          { label: "AS WATCH 2", href: "#montres" },
          { label: "AS WATCH 3", productId: "as-watch-3", href: "#montres" },
        ],
      },
    ],
    featuredId: "as-watch-1",
    gradient: "/images/gradients/aurore.png",
    tagline: "Pensée pour l’action et la performance.",
    price: "70.000 XOF",
  },
};

export function Header() {
  const [overlay, setOverlay] = useState<OverlayState>(null);
  const [selectedFeatured, setSelectedFeatured] = useState<Record<MegaMenuKey, string>>({
    ordinateurs: "revo-corp-5",
    lunettes: "shaka-x4",
    montres: "as-watch-1",
  });
  const [searchQuery, setSearchQuery] = useState("rev");
  const { items, badgeLabel, totalPrice, updateQty, lastAddedName } = useCart();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOverlay(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    function onPointerDown(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOverlay(null);
      }
    }
    if (overlay && overlay !== "mobile") {
      document.addEventListener("mousedown", onPointerDown);
      return () => document.removeEventListener("mousedown", onPointerDown);
    }
  }, [overlay]);

  const activeMegaMenu =
    overlay === "ordinateurs" || overlay === "lunettes" || overlay === "montres"
      ? overlay
      : null;

  const filteredProducts = Object.values(CATALOG_PRODUCTS).filter((product) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return product.name.toLowerCase().includes(q) || product.subtitle.toLowerCase().includes(q);
  });

  return (
    <>
      {/* Project-specific mappings; these are not Figma's proprietary filter formula.
          Refraction 0-100 => 0-40 SVG units; depth => 1x-2x displacement-map contrast;
          dispersion => 0-1px RGB offsets; base optical softness is 1.2px;
          frost adds 0-2.5px Gaussian sigma;
          splay => 0-2px edge dilation. The low-frequency map stays fixed to the glass. */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter
            id="asuka-glass-refraction"
            x="-10%"
            y="-70%"
            width="120%"
            height="240%"
            primitiveUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={GLASS_FILTER.noiseFrequency}
              numOctaves="1"
              seed="3"
              result="glass-map"
            />
            <feComponentTransfer in="glass-map" result="depth-map">
              <feFuncR
                type="linear"
                slope={GLASS_FILTER.depthMapContrast}
                intercept={GLASS_FILTER.depthMapIntercept}
              />
              <feFuncG
                type="linear"
                slope={GLASS_FILTER.depthMapContrast}
                intercept={GLASS_FILTER.depthMapIntercept}
              />
            </feComponentTransfer>
            <feDisplacementMap
              in="SourceGraphic"
              in2="depth-map"
              scale={GLASS_FILTER.displacementScale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="refracted"
            />
            <feGaussianBlur
              in="refracted"
              stdDeviation={GLASS_FILTER.opticalSoftness}
              result="optically-softened"
            />
            {GLASS_SETTINGS.frost > 0 && (
              <feGaussianBlur
                in="optically-softened"
                stdDeviation={GLASS_FILTER.frostDeviation}
                result="frosted"
              />
            )}
            <feColorMatrix
              in={GLASS_SETTINGS.frost > 0 ? "frosted" : "optically-softened"}
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 0 0 0  1 0 0 0 0"
              result="warm"
            />
            <feOffset
              in="warm"
              dx={-GLASS_FILTER.channelOffset}
              dy={GLASS_FILTER.channelOffset}
              result="warm-fringe"
            />
            <feComposite in="warm-fringe" in2="warm" operator="out" result="warm-edge" />
            <feColorMatrix
              in={GLASS_SETTINGS.frost > 0 ? "frosted" : "optically-softened"}
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 1 0 0"
              result="cool"
            />
            <feOffset
              in="cool"
              dx={GLASS_FILTER.channelOffset}
              dy={-GLASS_FILTER.channelOffset}
              result="cool-fringe"
            />
            <feComposite in="cool-fringe" in2="cool" operator="out" result="cool-edge" />
            {GLASS_SETTINGS.splay > 0 && (
              <>
                <feMorphology
                  in="warm-edge"
                  operator="dilate"
                  radius={GLASS_FILTER.splayRadius}
                  result="warm-splayed"
                />
                <feMorphology
                  in="cool-edge"
                  operator="dilate"
                  radius={GLASS_FILTER.splayRadius}
                  result="cool-splayed"
                />
              </>
            )}
            <feMerge>
              <feMergeNode in={GLASS_SETTINGS.frost > 0 ? "frosted" : "optically-softened"} />
              <feMergeNode in={GLASS_SETTINGS.splay > 0 ? "warm-splayed" : "warm-edge"} />
              <feMergeNode in={GLASS_SETTINGS.splay > 0 ? "cool-splayed" : "cool-edge"} />
            </feMerge>
          </filter>
        </defs>
      </svg>
      <header
        ref={headerRef}
        className="relative z-50 h-[70px] border-b border-black/[0.06] text-[#222222] transition-[background-color,border-color] duration-300 md:sticky md:top-0 md:max-xl:h-[64px]"
      >
        <div
          aria-hidden="true"
          className="navbar-glass-surface pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundColor: `rgba(255,255,255,${GLASS_SURFACE_OPACITY})`,
            backgroundImage: `linear-gradient(${GLASS_SETTINGS.lightAngle}deg, rgba(255,255,255,${GLASS_SETTINGS.lightIntensity / 100}), transparent 60%)`,
          }}
        />

        <div         className="relative z-10 mx-auto flex h-full max-w-[1112px] items-center justify-between px-5 md:px-8 md:max-xl:px-5 xl:px-0">
          <a
            href="#"
            onClick={() => setOverlay(null)}
            aria-label="Accueil ASUKA"
            className="inline-flex shrink-0 items-center text-[#222222] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222]"
          >
            <SpadeIcon className="h-[24px] w-[24px]" />
          </a>

          <nav className="hidden items-center gap-4 xl:flex xl:ml-5 xl:gap-[40px]" aria-label="Navigation principale">
            {navigation.map((item) => {
              const isActive = item.menuKey && overlay === item.menuKey;
              if (item.menuKey) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    aria-expanded={Boolean(isActive)}
                    onClick={() =>
                      setOverlay(isActive ? null : item.menuKey!)
                    }
                    className={`${navigationTriggerClassName} ${
                      isActive ? "font-semibold text-[#222222]" : "font-normal text-[#767676]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOverlay(null)}
                  className="whitespace-nowrap text-[13px] font-normal text-[#767676] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222]"
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="relative flex items-center gap-4 sm:gap-5 xl:gap-[24px]">
            <button
              type="button"
              aria-label="Recherche"
              aria-expanded={overlay === "search"}
              onClick={() => setOverlay(overlay === "search" ? null : "search")}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] transition-[background-color,transform] hover:bg-black/[0.05] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
            >
              <Image src="/icons/search.svg" width={48} height={48} alt="" className="h-[19px] w-[19px]" />
            </button>

            <a
              href="#footer"
              aria-label="Compte utilisateur"
              onClick={() => setOverlay(null)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#222222] transition-[background-color,transform] hover:bg-black/[0.05] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
            >
              <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="8.2" r="3.4" />
                <path d="M5.2 20c.9-3.9 3.2-5.8 6.8-5.8s5.9 1.9 6.8 5.8" strokeLinecap="round" />
              </svg>
            </a>

            <button
              type="button"
              aria-label={`Panier (${badgeLabel} articles)`}
              aria-expanded={overlay === "cart"}
              onClick={() => setOverlay(overlay === "cart" ? null : "cart")}
              className="relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#222222] transition-[background-color,transform] hover:bg-black/[0.05] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
            >
              <Image src="/icons/cart.svg" width={45} height={45} alt="" className="h-[20px] w-[20px]" />
              <span className="absolute -right-1 -top-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-[#F73030] px-1 text-[9px] font-semibold leading-none text-white">
                {badgeLabel}
              </span>
            </button>

            <button
              type="button"
              aria-label="Ouvrir le menu"
              aria-expanded={overlay === "mobile"}
              onClick={() => setOverlay(overlay === "mobile" ? null : "mobile")}
              className="ml-0.5 flex h-8 w-8 cursor-pointer flex-col items-center justify-center gap-[4.5px] rounded-full hover:bg-black/[0.05] xl:hidden"
            >
              <span className="h-[1.5px] w-5 rounded-full bg-current" />
              <span className="h-[1.5px] w-5 rounded-full bg-current" />
              <span className="h-[1.5px] w-5 rounded-full bg-current" />
            </button>

            {/* Cart Glass Popover */}
            {overlay === "cart" && (
              <div
                role="dialog"
                aria-label="Panier"
                className="asuka-panel-in fixed right-4 top-[78px] z-50 w-[min(360px,calc(100vw-32px))] rounded-[24px] border border-white/60 bg-white/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.16)] backdrop-blur-2xl sm:absolute sm:right-0 sm:top-[56px]"
              >
                <div className="max-h-[340px] divide-y divide-[#E9E9E9] overflow-y-auto pr-1">
                  {items.length === 0 ? (
                    <p className="py-8 text-center text-[14px] text-[#767676]">
                      Votre panier est vide.
                    </p>
                  ) : (
                    items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 py-3.5 first:pt-1">
                        <div className="relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-[10px] bg-[#F8F8F8] p-1">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            loading="eager"
                            sizes="52px"
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-medium text-[#222222]">
                            {item.name}
                          </p>
                          <p className="text-[12px] text-[#767676]">
                            {formatXOF(item.unitPrice * item.qty)}
                          </p>
                        </div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#D9D9D9] bg-white px-2.5 py-1 text-[12px]">
                          <button
                            type="button"
                            aria-label={`Retirer un ${item.name}`}
                            onClick={() => updateQty(item.id, -1)}
                            className="h-5 w-5 cursor-pointer rounded-full text-[#222222] transition-colors hover:bg-[#E9E9E9]"
                          >
                            −
                          </button>
                          <span className="min-w-[18px] text-center font-medium tabular-nums">
                            {String(item.qty).padStart(2, "0")}
                          </span>
                          <button
                            type="button"
                            aria-label={`Ajouter un ${item.name}`}
                            onClick={() => updateQty(item.id, 1)}
                            className="h-5 w-5 cursor-pointer rounded-full text-[#222222] transition-colors hover:bg-[#E9E9E9]"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E9E9E9] pt-4">
                  <div>
                    <p className="text-[12px] text-[#767676]">Total :</p>
                    <p className="text-[15px] font-semibold text-[#222222]">
                      {formatXOF(totalPrice)}
                    </p>
                  </div>
                  <a
                    href="#produits"
                    onClick={() => setOverlay(null)}
                    className="inline-flex h-[44px] items-center justify-center rounded-[12px] bg-[#4D4D4D] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#222222]"
                  >
                    Commander
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Mega-Menus (Ordinateurs, Lunettes, Montres) */}
        {activeMegaMenu && (
          <div className="asuka-panel-in hidden border-b border-black/[0.06] bg-white/97 shadow-[0_28px_64px_rgba(0,0,0,0.12)] backdrop-blur-2xl xl:block">
            <div className="mx-auto grid max-w-[1112px] grid-cols-[1fr_540px] gap-10 px-8 py-10 xl:px-0">
              <div className="flex gap-14">
                {megaMenuData[activeMegaMenu].columns.map((col) => (
                  <div key={col.title}>
                    <p className="mb-4 text-[11px] font-semibold tracking-wider text-[#222222]">
                      {col.title}
                    </p>
                    <ul className="space-y-2.5 text-[13px]">
                      {col.items.map((item) => {
                        const isPicked =
                          item.productId &&
                          selectedFeatured[activeMegaMenu] === item.productId;
                        return (
                          <li key={item.label}>
                            <a
                              href={item.href}
                              onMouseEnter={() => {
                                if (item.productId) {
                                  setSelectedFeatured((prev) => ({
                                    ...prev,
                                    [activeMegaMenu]: item.productId!,
                                  }));
                                }
                              }}
                              onClick={() => setOverlay(null)}
                              className={`transition-colors hover:text-[#222222] ${
                                isPicked
                                  ? "font-medium text-[#222222] underline underline-offset-4"
                                  : "text-[#767676]"
                              }`}
                            >
                              {item.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              {(() => {
                const featId = selectedFeatured[activeMegaMenu];
                const feat = CATALOG_PRODUCTS[featId] || CATALOG_PRODUCTS[megaMenuData[activeMegaMenu].featuredId];
                return (
                  <div className="relative flex items-center justify-between overflow-hidden rounded-[20px] bg-[#F8F8F8] p-6">
                    <div className="relative z-10 max-w-[230px]">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[14px] font-medium text-[#222222]">
                          {formatXOF(feat.unitPrice)}
                        </span>
                        <a
                          href={feat.href}
                          onClick={() => setOverlay(null)}
                          aria-label={`Voir ${feat.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#222222] text-[#222222] transition-colors hover:bg-[#222222] hover:text-white"
                        >
                          ↗
                        </a>
                      </div>
                      <h3 className="text-[32px] font-light leading-[1.06] text-[#222222]">
                        {feat.name}
                      </h3>
                      <p className="mt-2 text-[13px] text-[#4A4A4A]">
                        {megaMenuData[activeMegaMenu].tagline}
                      </p>
                      <div className="mt-5">
                        <AddToCartButton productId={feat.id} className="h-[44px] text-[13px] sm:h-[46px]" />
                      </div>
                    </div>

                    <div className="relative h-[220px] w-[240px] shrink-0 overflow-hidden rounded-[16px]">
                      <Image
                        src={megaMenuData[activeMegaMenu].gradient}
                        alt=""
                        fill
                        sizes="240px"
                        className="object-cover opacity-80"
                      />
                      <div className="asuka-grain absolute inset-0" />
                      <div className="relative z-10 h-full w-full p-2">
                        <Product3DViewer
                          src={feat.image}
                          alt={feat.name}
                          sizes="240px"
                          className="object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.18)]"
                        />
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Search Glass Overlay */}
        {overlay === "search" && (
          <div className="asuka-panel-in border-b border-black/[0.06] bg-white/97 shadow-[0_28px_64px_rgba(0,0,0,0.14)] backdrop-blur-2xl">
            <div className="mx-auto max-w-[1112px] px-5 py-7 md:px-8 xl:px-0">
              <div className="flex items-center gap-4">
                <div className="flex h-[50px] flex-1 items-center gap-3 rounded-full border border-[#222222] bg-white px-5">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#222222]" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="10.5" cy="10.5" r="6.25" />
                    <path d="m15.2 15.2 4.6 4.6" strokeLinecap="round" />
                  </svg>
                  <input
                    type="search"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un ordinateur, une montre, des lunettes..."
                    className="min-w-0 flex-1 bg-transparent text-[14px] text-[#222222] outline-none placeholder:text-[#9B9B9B]"
                  />
                  <span className="hidden text-[12px] text-[#9B9B9B] sm:inline">
                    Échap pour fermer
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setOverlay(null)}
                  className="cursor-pointer text-[13px] font-medium text-[#222222] hover:opacity-60"
                >
                  Fermer
                </button>
              </div>

              <div className="mt-7 grid gap-8 md:grid-cols-[220px_1fr_240px]">
                <div className="hidden md:block">
                  <p className="text-[11px] font-semibold tracking-wider text-[#9B9B9B]">
                    RECHERCHES RÉCENTES
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["AS WATCH 3", "SHAKA X4", "REVO CORP 5"].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchQuery(term)}
                        className="cursor-pointer rounded-full border border-[#D9D9D9] px-3 py-1 text-[12px] text-[#222222] hover:bg-[#F8F8F8]"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#9B9B9B]">
                    PRODUITS ({filteredProducts.length})
                  </p>
                  <div className="mt-3 divide-y divide-[#E9E9E9]">
                    {filteredProducts.slice(0, 4).map((prod) => (
                      <a
                        key={prod.id}
                        href={prod.href}
                        onClick={() => setOverlay(null)}
                        className="flex items-center justify-between gap-4 rounded-[12px] px-3 py-2.5 transition-colors hover:bg-[#F8F8F8]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative h-11 w-11 shrink-0 rounded-[8px] bg-[#F8F8F8]">
                            <Image src={prod.image} alt={prod.name} fill sizes="44px" className="object-contain p-1" />
                          </div>
                          <div>
                            <p className="text-[14px] font-medium text-[#222222]">{prod.name}</p>
                            <p className="text-[12px] text-[#767676]">{prod.subtitle}</p>
                          </div>
                        </div>
                        <span className="text-[13px] font-medium text-[#222222]">
                          {formatXOF(prod.unitPrice)} ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="hidden rounded-[16px] bg-[#F8F8F8] p-4 md:block">
                  <p className="text-[11px] font-semibold tracking-wider text-[#9B9B9B]">
                    RACCOURCIS
                  </p>
                  <ul className="mt-3 space-y-2.5 text-[13px] text-[#222222]">
                    <li>
                      <a href="#services" onClick={() => setOverlay(null)} className="flex justify-between hover:opacity-65">
                        <span>Faire réparer un appareil</span><span>›</span>
                      </a>
                    </li>
                    <li>
                      <a href="#faq" onClick={() => setOverlay(null)} className="flex justify-between hover:opacity-65">
                        <span>Garantie constructeur</span><span>›</span>
                      </a>
                    </li>
                    <li>
                      <a href="#cta" onClick={() => setOverlay(null)} className="flex justify-between hover:opacity-65">
                        <span>Nous contacter</span><span>›</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

      </header>

      {/* Mobile Full-Height Drawer rendered outside backdrop-blur <header> so fixed inset-0 spans 100vh */}
      {overlay === "mobile" && (
        <div className="asuka-panel-in fixed inset-0 z-50 flex flex-col bg-white/96 backdrop-blur-2xl xl:hidden">
          <div className="flex h-[70px] items-center justify-between border-b border-[#E9E9E9] px-5">
            <SpadeIcon className="h-[24px] w-[24px]" />
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={() => setOverlay(null)}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#222222] hover:bg-black/[0.05]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="flex-1 overflow-y-auto px-6 py-4">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOverlay(null)}
                className="flex items-center justify-between border-b border-[#E9E9E9] py-4 text-[18px] font-light text-[#222222] last:border-b-0"
              >
                <span>{item.label}</span>
                {item.mobileChevron && (
                  <span aria-hidden="true" className="text-[18px] text-[#9B9B9B]">›</span>
                )}
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-[#E9E9E9] bg-[#F8F8F8] px-6 py-5">
            <a
              href="#footer"
              onClick={() => setOverlay(null)}
              className="flex h-[48px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#222222] text-[14px] font-semibold text-white"
            >
              <span>Mon espace client</span>
            </a>
            <button
              type="button"
              onClick={() => setOverlay("cart")}
              className="flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-[#222222] bg-white text-[14px] font-semibold text-[#222222]"
            >
              <span>Mon panier ({badgeLabel})</span>
            </button>
          </div>
        </div>
      )}

      {/* Dimmed Backdrop when Mega-Menu or Search is open */}
      {(activeMegaMenu || overlay === "search") && (
        <div
          aria-hidden="true"
          onClick={() => setOverlay(null)}
          className="fixed inset-0 top-[70px] z-40 bg-black/25 backdrop-blur-[3px] transition-opacity"
        />
      )}

      {/* Subtle glass toast when adding to cart */}
      {lastAddedName && (
        <div
          role="status"
          aria-live="polite"
          className="asuka-panel-in fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[16px] border border-white/40 bg-[#222222]/90 px-5 py-3.5 text-[13px] font-medium text-white shadow-[0_16px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#1E9E5A]" />
          <span>{lastAddedName} ajouté au panier</span>
        </div>
      )}
    </>
  );
}
