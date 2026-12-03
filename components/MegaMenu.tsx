"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/data/boutique";
import { MEGAMENU_SUBTRACT_BG } from "@/data/figma-assets";
import { useCart } from "@/components/CartProvider";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { Product3DPreview } from "@/components/Product3DPreview";

export type MegaMenuCategory = "Ordinateurs" | "Lunettes" | "Montres";

interface MegaMenuItem {
  label: string;
  productSlug: string;
  featuredTitle: string;
  featuredSubtitle: string;
}

interface MegaMenuColumn {
  title: string;
  items: MegaMenuItem[];
}

const MEGA_MENU_CONFIG: Record<
  MegaMenuCategory,
  { columns: MegaMenuColumn[]; defaultItem: MegaMenuItem }
> = {
  Ordinateurs: {
    columns: [
      {
        title: "Revo Corp",
        items: [
          {
            label: "Revo Corp 1",
            productSlug: "revo-corp-5",
            featuredTitle: "REVO CORP 5",
            featuredSubtitle: "L'ordinateur de bureau réinventé",
          },
          {
            label: "Revo Corp 2",
            productSlug: "revo-corp-5",
            featuredTitle: "REVO CORP 5",
            featuredSubtitle: "L'ordinateur de bureau réinventé",
          },
          {
            label: "Revo Corp 3",
            productSlug: "revo-corp-5",
            featuredTitle: "REVO CORP 5",
            featuredSubtitle: "L'ordinateur de bureau réinventé",
          },
          {
            label: "Revo Corp 4",
            productSlug: "revo-corp-5",
            featuredTitle: "REVO CORP 5",
            featuredSubtitle: "L'ordinateur de bureau réinventé",
          },
          {
            label: "Revo Corp 5",
            productSlug: "revo-corp-5",
            featuredTitle: "REVO CORP 5",
            featuredSubtitle: "L'ordinateur de bureau réinventé",
          },
        ],
      },
      {
        title: "Revo Free",
        items: [
          {
            label: "Fifa R",
            productSlug: "fifa-r",
            featuredTitle: "Fifa R",
            featuredSubtitle: "Conçue pour une utilisation simple et efficace",
          },
          {
            label: "Chango R",
            productSlug: "chango-r",
            featuredTitle: "Chango R",
            featuredSubtitle:
              "Conçue pour un usage professionnel et performant",
          },
        ],
      },
    ],
    defaultItem: {
      label: "Revo Corp 5",
      productSlug: "revo-corp-5",
      featuredTitle: "REVO CORP 5",
      featuredSubtitle: "L'ordinateur de bureau réinventé",
    },
  },
  Lunettes: {
    columns: [
      {
        title: "AS GLASS",
        items: [
          {
            label: "SHAKA X4",
            productSlug: "shaka-x4",
            featuredTitle: "SHAKA X4",
            featuredSubtitle: "L’avenir se porte sur le nez",
          },
          {
            label: "AVIATOR",
            productSlug: "shaka-x4",
            featuredTitle: "SHAKA X4",
            featuredSubtitle: "L’avenir se porte sur le nez",
          },
          {
            label: "ALPHA",
            productSlug: "shaka-x4",
            featuredTitle: "SHAKA X4",
            featuredSubtitle: "L’avenir se porte sur le nez",
          },
        ],
      },
    ],
    defaultItem: {
      label: "SHAKA X4",
      productSlug: "shaka-x4",
      featuredTitle: "SHAKA X4",
      featuredSubtitle: "L’avenir se porte sur le nez",
    },
  },
  Montres: {
    columns: [
      {
        title: "AS WATCH",
        items: [
          {
            label: "AS WATCH 1",
            productSlug: "as-watch-1",
            featuredTitle: "AS watch 1",
            featuredSubtitle: "Pensée pour l’action et la performance.",
          },
          {
            label: "AS WATCH 2",
            productSlug: "as-watch-2",
            featuredTitle: "AS watch 2",
            featuredSubtitle:
              "Élégance, sobriété et efficacité au quotidien.",
          },
          {
            label: "AS WATCH 3",
            productSlug: "as-watch-3",
            featuredTitle: "AS watch 3",
            featuredSubtitle: "Pour ceux qui créent le futur.",
          },
        ],
      },
    ],
    defaultItem: {
      label: "AS WATCH 1",
      productSlug: "as-watch-1",
      featuredTitle: "AS watch 1",
      featuredSubtitle: "Pensée pour l’action et la performance.",
    },
  },
};

interface MegaMenuProps {
  category: MegaMenuCategory;
  onClose: () => void;
}

export function MegaMenu({ category, onClose }: MegaMenuProps) {
  const config = MEGA_MENU_CONFIG[category];
  const { addItem } = useCart();
  const [selectedItem, setSelectedItem] = useState<MegaMenuItem>(
    config.defaultItem
  );
  const [added, setAdded] = useState(false);

  const product = getProductBySlug(selectedItem.productSlug);
  const subtractBg = MEGAMENU_SUBTRACT_BG[selectedItem.productSlug];
  const isWideCard = category === "Ordinateurs";

  function handleAddToCart() {
    if (!product) return;
    addItem(product, product.variants[0] || "Standard", 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return (
    <>
      {/* Zone de fermeture backdrop (derrière le header z-20 et le panneau z-20) */}
      <div
        className="animate-figma-fade fixed inset-0 z-10 hidden bg-[#212121]/25 backdrop-blur-[2px] desktop:block"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panneau Méga-menu — ancré exactement sous le header (top-full) */}
      <div
        role="region"
        aria-label={`Méga-menu ${category}`}
        className="animate-figma-dissolve shadow-figma-elevated absolute inset-x-0 top-full z-20 hidden border-b border-[#E9E9E9] bg-blanc desktop:block"
      >
        <div className="mx-auto flex min-h-[449px] w-full max-w-[1512px] items-start justify-between gap-[50px] px-12 py-[36px] xl:px-[228px]">
          {/* Colonnes de gammes à gauche */}
          <div className="flex items-start gap-[24px]">
            {config.columns.map((col) => (
              <div key={col.title} className="flex w-[200px] flex-col gap-[24px]">
                <h3 className="text-[16px] font-bold leading-[19.5px] text-encre">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-[16px]">
                  {col.items.map((item) => {
                    const isActive = selectedItem.label === item.label;
                    return (
                      <li key={item.label}>
                        <Link
                          href={`/boutique/${item.productSlug}`}
                          onMouseEnter={() => {
                            setSelectedItem(item);
                            setAdded(false);
                          }}
                          onFocus={() => {
                            setSelectedItem(item);
                            setAdded(false);
                          }}
                          onClick={onClose}
                          className={`inline-flex items-center rounded-[6px] px-[5px] py-[2px] text-[14px] leading-[17.1px] transition-colors ${
                            isActive
                              ? "font-semibold text-encre"
                              : "font-normal text-encre-70 hover:text-encre"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Carte produit vedette à droite avec forme découpée Subtract exacte Figma */}
          {product && (
            <div
              className={`relative shrink-0 ${
                isWideCard ? "h-[377px] w-[552px]" : "h-[372px] w-[520px]"
              }`}
            >
              {/* Forme découpée Subtract exportée de Figma */}
              {subtractBg && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${
                    isWideCard
                      ? "left-0 top-[11px] h-[302px] w-[547px]"
                      : "right-0 top-0 h-[368px] w-[340px]"
                  }`}
                >
                  <Image
                    key={subtractBg}
                    src={subtractBg}
                    alt=""
                    fill
                    sizes={isWideCard ? "547px" : "340px"}
                    className="object-contain object-left-top transition-opacity duration-200"
                  />
                </div>
              )}

              {/* Prix + Bouton carré flèche 50x50 en haut à droite (encoche Subtract) */}
              <div className="absolute right-[4px] top-0 z-20 flex items-center gap-[18px]">
                <div className="text-right text-[16px] font-medium leading-[19.5px] text-encre">
                  <div>{product.priceNumber}</div>
                  <div>XOF</div>
                </div>
                <Link
                  href={`/boutique/${product.slug}`}
                  onClick={onClose}
                  aria-label={`Voir la fiche ${product.name}`}
                  className="flex h-[50px] w-[50px] items-center justify-center rounded-[16px] border border-encre bg-blanc/80 text-encre transition-all duration-150 hover:bg-encre hover:text-blanc"
                >
                  <ArrowUpRightIcon size={18} />
                </Link>
              </div>

              {/* Contenu texte à gauche + Produit 3D */}
              <div
                className={`relative z-10 flex h-full items-center justify-between ${
                  isWideCard
                    ? "pl-[56px] pr-[6px] pt-[24px]"
                    : "pl-[16px] pr-[16px] pt-[36px]"
                }`}
              >
                <div className="flex w-[195px] shrink-0 flex-col gap-[22px]">
                  <div className="flex flex-col gap-[12px]">
                    <h4 className="text-[32px] font-light leading-[38px] text-encre">
                      {selectedItem.featuredTitle}
                    </h4>
                    <p className="text-[15px] font-normal leading-[19.5px] text-encre">
                      {selectedItem.featuredSubtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="inline-flex h-[48px] w-fit items-center justify-center gap-2 rounded-[12px] bg-encre-80 px-[16px] py-[12px] text-[15px] font-semibold leading-[24px] text-blanc transition-colors duration-150 hover:bg-encre"
                  >
                    {added ? (
                      <>
                        <CheckIcon size={16} />
                        <span>Ajouté</span>
                      </>
                    ) : (
                      <span>Ajouter au panier</span>
                    )}
                  </button>
                </div>

                <Product3DPreview
                  key={product.slug}
                  src={product.image}
                  alt={product.name}
                  priority
                  sizes="290px"
                  className="h-[300px] w-[285px] shrink-0 translate-y-[18px]"
                  imageWrapperClassName="h-[250px] w-[250px]"
                  shadowClassName="bottom-3 h-[16px] w-[180px] blur-[10px]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
