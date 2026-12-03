"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  FILTERS,
  PRODUCTS,
  SORT_OPTIONS,
  type Product,
  type ProductCategory,
  type SortOptionId,
} from "@/data/boutique";
import { ChevronDownIcon, CloseIcon } from "@/components/Icons";
import { Product3DPreview } from "@/components/Product3DPreview";

const VALID_CATEGORIES: ReadonlySet<string> = new Set<ProductCategory>([
  "Tout",
  "Ordinateurs",
  "Lunettes",
  "Montres",
  "Moniteurs",
  "Accessoires",
]);

function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={`/boutique/${product.slug}`}
      className="group block focus-visible:rounded-[24px]"
    >
      {/* Visuel produit (Reflet radial masque + interaction 3D 9 zones exacte Figma) */}
      <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[19px] bg-blanc transition-shadow duration-300 ease-out group-hover:shadow-figma-kpi md:rounded-[24px] desktop:aspect-[305/300] desktop:rounded-[33px]">
        {!imgError ? (
          <Product3DPreview
            src={product.image}
            alt={product.name}
            priority={priority}
            sizes="(max-width: 767px) 140px, (max-width: 1199px) 179px, 248px"
            className="h-[82%] w-[82%]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-blanc p-4 text-center">
            <span className="text-[12px] font-semibold uppercase tracking-widest text-gris">
              {product.category}
            </span>
            <span className="mt-1 text-[14px] font-semibold text-encre">
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Informations Desktop (>= 1200px) : Titre + Description a gauche, Prix a droite */}
      <div className="mt-[14px] hidden items-start justify-between gap-[8px] desktop:flex">
        <div className="flex min-w-0 flex-col gap-[4px]">
          <h2 className="text-[20px] font-semibold leading-[26px] text-encre transition-opacity duration-200 group-hover:opacity-75">
            {product.name}
          </h2>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70">
            {product.description}
          </p>
        </div>
        <span className="shrink-0 whitespace-nowrap pt-[2px] text-right text-[14px] font-semibold leading-[21px] text-encre">
          {product.priceFormatted}
        </span>
      </div>

      {/* Informations Mobile & Tablette (< 1200px) : Titre + Prix uniquement, sans description */}
      <div className="mt-[10px] flex flex-col desktop:hidden">
        <h2 className="text-[16px] font-semibold leading-[24px] text-encre">
          {product.name}
        </h2>
        <span className="text-[14px] font-normal leading-[21px] text-encre-70">
          {product.priceFormatted}
        </span>
      </div>
    </Link>
  );
}

function BoutiqueCatalogInner() {
  const searchParams = useSearchParams();
  const urlKey = searchParams.toString();
  const urlCat = searchParams.get("cat");
  const defaultFilter: ProductCategory =
    urlCat && VALID_CATEGORIES.has(urlCat)
      ? (urlCat as ProductCategory)
      : "Tout";
  const defaultSearch = (searchParams.get("q") ?? "").trim();

  const [filterOverride, setFilterOverride] = useState<{
    urlKey: string;
    value: ProductCategory;
  } | null>(null);
  const [searchOverride, setSearchOverride] = useState<{
    urlKey: string;
    value: string;
  } | null>(null);
  const [sortBy, setSortBy] = useState<SortOptionId>("popular");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);

  const activeFilter: ProductCategory =
    filterOverride?.urlKey === urlKey ? filterOverride.value : defaultFilter;
  const searchTerm: string =
    searchOverride?.urlKey === urlKey ? searchOverride.value : defaultSearch;

  // Fermeture du menu de tri au clic exterieur et Echap
  useEffect(() => {
    if (!sortOpen) return;
    function handleOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setSortOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [sortOpen]);

  const filteredProducts = useMemo(() => {
    let list =
      activeFilter === "Tout"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeFilter);

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.gammeLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.priceValue - a.priceValue);
    } else {
      list.sort((a, b) => a.popularityRank - b.popularityRank);
    }
    return list;
  }, [activeFilter, searchTerm, sortBy]);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.id === sortBy)?.label ??
    "Trier : les plus populaires";

  return (
    <section
      id="catalogue"
      className="flex flex-col gap-[24px] desktop:gap-[48px]"
    >
      {/* Barre de filtres et tri */}
      <div className="flex flex-col gap-[12px]">
        <div className="flex items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filtrer par catégorie"
            className="no-scrollbar flex w-full items-center gap-[8px] overflow-x-auto pb-0.5 [scroll-snap-type:x_proximity] desktop:w-auto desktop:gap-[10px] desktop:overflow-visible desktop:pb-0"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              const desktopText =
                typeof filter.count === "number"
                  ? `${filter.label} (${filter.count})`
                  : filter.label;
              const mobileText =
                filter.id === "Tout" ? `Tout (${filter.count ?? 7})` : filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    setFilterOverride({ urlKey, value: filter.id })
                  }
                  className={`shrink-0 snap-start whitespace-nowrap rounded-full text-[14px] font-semibold leading-[21px] transition-colors duration-150 ease-out ${
                    isActive
                      ? "bg-encre px-[14px] py-[8px] text-blanc desktop:px-[18px] desktop:py-[10px]"
                      : "border border-ligne bg-blanc px-[14px] py-[8px] text-encre hover:border-encre desktop:px-[18px] desktop:py-[10px]"
                  }`}
                >
                  <span className="desktop:hidden">{mobileText}</span>
                  <span className="hidden desktop:inline">{desktopText}</span>
                </button>
              );
            })}
          </div>

          {/* Bouton de tri (Desktop uniquement) — chevron a gauche comme sur Figma */}
          <div ref={sortRef} className="relative hidden shrink-0 desktop:block">
            <button
              type="button"
              onClick={() => setSortOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              className="inline-flex h-[44px] min-w-[244px] items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] py-[13px] text-[14px] font-semibold leading-[17.066px] text-encre transition-colors duration-150 ease-out hover:bg-surface"
            >
              <ChevronDownIcon
                size={16}
                className={`shrink-0 transition-transform duration-150 ${
                  sortOpen ? "rotate-180" : ""
                }`}
              />
              <span>{currentSortLabel}</span>
            </button>

            {sortOpen && (
              <ul
                role="listbox"
                aria-label="Options de tri"
                className="animate-figma-dissolve shadow-figma-card absolute right-0 top-full z-20 mt-2 w-full rounded-[12px] border border-ligne bg-blanc p-1.5"
              >
                {SORT_OPTIONS.map((option) => (
                  <li key={option.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={sortBy === option.id}
                      onClick={() => {
                        setSortBy(option.id);
                        setSortOpen(false);
                      }}
                      className={`w-full rounded-[8px] px-3 py-2 text-left text-[14px] transition-colors ${
                        sortBy === option.id
                          ? "bg-fond font-semibold text-encre"
                          : "font-normal text-encre-70 hover:bg-fond hover:text-encre"
                      }`}
                    >
                      {option.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Puce de recherche active (si arrive depuis la barre de recherche) */}
        {searchTerm && (
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-[8px] rounded-full bg-surface px-[14px] py-[6px] text-[13px] font-semibold text-encre">
              <span>Recherche : « {searchTerm} »</span>
              <button
                type="button"
                aria-label="Effacer la recherche"
                onClick={() => setSearchOverride({ urlKey, value: "" })}
                className="flex h-[18px] w-[18px] items-center justify-center rounded-full hover:bg-blanc"
              >
                <CloseIcon size={12} />
              </button>
            </span>
          </div>
        )}
      </div>

      {/* Grille produits : 2 col mobile, 3 col tablette, 4 col desktop */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-[12px] gap-y-[24px] md:grid-cols-3 md:gap-x-[20px] md:gap-y-[24px] desktop:grid-cols-4 desktop:gap-x-[32px] desktop:gap-y-[48px]">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-[24px] bg-blanc px-6 py-16 text-center desktop:rounded-[33px]">
          <p className="text-[18px] font-semibold text-encre">
            {searchTerm
              ? `Aucun produit ne correspond à « ${searchTerm} ».`
              : `Aucun produit disponible dans « ${activeFilter} » pour le moment.`}
          </p>
          <p className="mt-2 text-[14px] text-encre-70">
            De nouveaux modèles ASUKA SPIRIT arrivent bientôt.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterOverride({ urlKey, value: "Tout" });
              setSearchOverride({ urlKey, value: "" });
            }}
            className="mt-5 inline-flex h-[44px] items-center justify-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre transition-colors duration-150 hover:bg-surface"
          >
            Voir toute la gamme (7)
          </button>
        </div>
      )}
    </section>
  );
}

export function BoutiqueCatalog() {
  return (
    <Suspense fallback={<div className="min-h-[480px]" />}>
      <BoutiqueCatalogInner />
    </Suspense>
  );
}
