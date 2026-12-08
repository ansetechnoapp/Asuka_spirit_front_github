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

interface MegaMenuCardLayout {
  card: { w: number; h: number };
  subtract: { left?: number; right?: number; top: number; w: number; h: number };
  priceAction: { left: number; top: number };
  text: { left: number; top: number; subtitleMaxW?: number };
  visual:
    | {
        kind: "product3d";
        left: number;
        top: number;
        w: number;
        h: number;
      }
    | {
        kind: "shaka-glasses";
        left: number;
        top: number;
        w: number;
        h: number;
      };
}

/**
 * Géométrie exacte des 7 cartes produits dans `99 · Overlays (méga-menus & mini-panier)` :
 * Figma 1:4862 (REVO CORP 5), 1:4898 (FIFA R), 1:4934 (CHANGO R),
 * 1:4570 (SHAKA X4), 1:4676/1:4709/1:4742 (AS WATCH 1/2/3).
 */
const MEGA_MENU_CARD_LAYOUTS: Record<string, MegaMenuCardLayout> = {
  "revo-corp-5": {
    card: { w: 552, h: 377 },
    subtract: { left: 0, top: 11, w: 547, h: 302 },
    priceAction: { left: 391, top: 0 },
    text: { left: 84, top: 81 },
    visual: { kind: "product3d", left: 261, top: 71, w: 300, h: 300 },
  },
  "fifa-r": {
    card: { w: 525, h: 377 },
    subtract: { left: 0, top: 24, w: 525, h: 302 },
    priceAction: { left: 313, top: 0 },
    text: { left: 21, top: 121 },
    visual: { kind: "product3d", left: 207, top: 62, w: 318, h: 318 },
  },
  "chango-r": {
    card: { w: 562, h: 376 },
    subtract: { left: 15, top: 11, w: 547, h: 302 },
    priceAction: { left: 401, top: 0 },
    text: { left: 329, top: 72 },
    visual: { kind: "product3d", left: -9, top: 56, w: 330, h: 330 },
  },
  "shaka-x4": {
    card: { w: 554, h: 377 },
    subtract: { right: 0, top: 5, w: 340, h: 372 },
    priceAction: { left: 0, top: 17 },
    text: { left: 0, top: 91, subtitleMaxW: 130 },
    visual: { kind: "shaka-glasses", left: 214, top: 0, w: 340, h: 377 },
  },
  "as-watch-1": {
    card: { w: 548, h: 377 },
    subtract: { left: 5, top: 0, w: 326, h: 357 },
    priceAction: { left: 368, top: 20 },
    text: { left: 368, top: 94 },
    visual: { kind: "product3d", left: -10, top: 13, w: 354, h: 354 },
  },
  "as-watch-2": {
    card: { w: 548, h: 377 },
    subtract: { left: 5, top: 0, w: 326, h: 357 },
    priceAction: { left: 368, top: 20 },
    text: { left: 368, top: 94 },
    visual: { kind: "product3d", left: -10, top: 13, w: 354, h: 354 },
  },
  "as-watch-3": {
    card: { w: 548, h: 377 },
    subtract: { left: 5, top: 0, w: 326, h: 357 },
    priceAction: { left: 368, top: 20 },
    text: { left: 368, top: 94, subtitleMaxW: 130 },
    visual: { kind: "product3d", left: -10, top: 13, w: 354, h: 354 },
  },
};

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
  const cardLayout =
    MEGA_MENU_CARD_LAYOUTS[selectedItem.productSlug] ??
    MEGA_MENU_CARD_LAYOUTS["revo-corp-5"];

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
        <div className="w-full px-8 xl:px-12">
          <div className="mx-auto flex min-h-[449px] w-full max-w-[1056px] items-start justify-between gap-[40px] py-[36px]">
            {/* Colonnes de gammes à gauche */}
            <div className="flex shrink-0 items-start gap-[24px]">
              {config.columns.map((col) => (
                <div key={col.title} className="flex w-[200px] flex-col gap-[24px]">
                  <h3 className="text-[16px] font-bold uppercase leading-[19.5px] text-encre">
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
                            className={`inline-flex items-center text-[14px] uppercase leading-[17.1px] transition-colors ${
                              isActive
                                ? "pl-[5px] font-medium text-encre underline underline-offset-4"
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

            {/* Carte produit vedette à droite avec disposition exacte Figma par produit */}
            {product && (
              <div
                className="relative shrink-0"
                style={{
                  width: `${cardLayout.card.w}px`,
                  height: `${cardLayout.card.h}px`,
                }}
              >
                {/* Forme découpée Subtract exportée de Figma (sauf Shaka X4 encapsulée avec ses lunettes) */}
                {subtractBg && cardLayout.visual.kind !== "shaka-glasses" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute"
                    style={{
                      left:
                        cardLayout.subtract.left !== undefined
                          ? `${cardLayout.subtract.left}px`
                          : undefined,
                      right:
                        cardLayout.subtract.right !== undefined
                          ? `${cardLayout.subtract.right}px`
                          : undefined,
                      top: `${cardLayout.subtract.top}px`,
                      width: `${cardLayout.subtract.w}px`,
                      height: `${cardLayout.subtract.h}px`,
                    }}
                  >
                    <Image
                      key={subtractBg}
                      src={subtractBg}
                      alt=""
                      fill
                      sizes={`${cardLayout.subtract.w}px`}
                      className="object-fill transition-opacity duration-200"
                    />
                  </div>
                )}

                {/* Visuel produit (Product3DPreview pour Ordinateurs/Montres ou Frame 1597886715 pour SHAKA X4) */}
                {cardLayout.visual.kind === "shaka-glasses" ? (
                  <div
                    className="pointer-events-none absolute"
                    style={{
                      left: `${cardLayout.visual.left}px`,
                      top: `${cardLayout.visual.top}px`,
                      width: `${cardLayout.visual.w}px`,
                      height: `${cardLayout.visual.h}px`,
                    }}
                  >
                    {subtractBg && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 top-[5px] h-[372px] w-[340px]"
                      >
                        <Image
                          key={subtractBg}
                          src={subtractBg}
                          alt=""
                          fill
                          sizes="340px"
                          className="object-fill"
                        />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[36px]">
                      <div className="relative left-[12.67%] top-[-7.68%] h-[90.52%] w-[108.62%] origin-top-left rotate-[12.18deg] overflow-hidden">
                        <div className="relative left-0 top-[-6.23%] h-[108.22%] w-full">
                          <Image
                            src="/images/products/lunettes.png"
                            alt={product.name}
                            fill
                            priority
                            sizes="400px"
                            className="object-fill"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="absolute z-10"
                    style={{
                      left: `${cardLayout.visual.left}px`,
                      top: `${cardLayout.visual.top}px`,
                      width: `${cardLayout.visual.w}px`,
                      height: `${cardLayout.visual.h}px`,
                    }}
                  >
                    <Product3DPreview
                      key={product.slug}
                      src={product.image}
                      alt={product.name}
                      priority
                      sizes={`${cardLayout.visual.w}px`}
                      className="h-full w-full"
                    />
                  </div>
                )}

                {/* Prix + Bouton carré flèche 50x50 (encoche Subtract ou haut du texte selon le produit) */}
                <div
                  className="absolute z-20 flex items-center gap-[20px]"
                  style={{
                    left: `${cardLayout.priceAction.left}px`,
                    top: `${cardLayout.priceAction.top}px`,
                  }}
                >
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

                {/* Bloc Titre + Sous-titre + Ajouter au panier */}
                <div
                  className="absolute z-20 flex w-[180px] flex-col"
                  style={{
                    left: `${cardLayout.text.left}px`,
                    top: `${cardLayout.text.top}px`,
                  }}
                >
                  <h4 className="text-[36px] font-light uppercase leading-[44px] text-encre">
                    {selectedItem.featuredTitle}
                  </h4>
                  <p
                    className="mt-[16px] text-[16px] font-normal leading-[20px] text-encre"
                    style={
                      cardLayout.text.subtitleMaxW
                        ? { maxWidth: `${cardLayout.text.subtitleMaxW}px` }
                        : undefined
                    }
                  >
                    {selectedItem.featuredSubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="mt-[24px] inline-flex h-[48px] min-w-[171px] w-fit cursor-pointer items-center justify-center gap-2 rounded-[12px] bg-encre-80 px-[16px] text-[16px] font-semibold leading-[24px] tracking-[-0.02em] text-blanc transition-colors duration-150 hover:bg-encre"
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
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
