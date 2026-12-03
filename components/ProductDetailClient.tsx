"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type Product } from "@/data/boutique";
import {
  PRODUCT_BAND_BG,
  PRODUCT_GALLERY_THUMBS,
} from "@/data/figma-assets";
import { useCart } from "@/components/CartProvider";
import { Product3DPreview } from "@/components/Product3DPreview";
import {
  ArrowLeftIcon,
  CartIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  ShieldCheckIcon,
  TruckIcon,
} from "@/components/Icons";

interface ProductDetailClientProps {
  product: Product;
  prevProduct: Product;
  nextProduct: Product;
}

export function ProductDetailClient({
  product,
  prevProduct,
  nextProduct,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [added, setAdded] = useState(false);

  // Accordeons Desktop (Public cible ouvert par defaut, Gamme ferme)
  const [desktopAccordion, setDesktopAccordion] = useState<
    "public" | "gamme" | null
  >("public");
  const [showAllSpecs, setShowAllSpecs] = useState(false);

  // Accordeons Mobile & Tablette (Pour qui ? ouvert par defaut)
  const [mobileAccordions, setMobileAccordions] = useState<{
    pourQui: boolean;
    livraison: boolean;
    boite: boolean;
  }>({
    pourQui: true,
    livraison: false,
    boite: false,
  });

  const bandBg = PRODUCT_BAND_BG[product.slug];
  const galleryThumbs = PRODUCT_GALLERY_THUMBS[product.slug] ?? [
    { id: 0, label: "Vue principale", src: product.image },
  ];
  const activeImageSrc = galleryThumbs[activeThumb]?.src ?? product.image;

  const qtyFormatted = String(quantity).padStart(2, "0");
  const hasMoreSpecs = product.desktopSpecs.length > 5;
  const mobileSpecs =
    product.mobileSpecs.length > 0 ? product.mobileSpecs : product.desktopSpecs;

  function handleAddToCart() {
    addItem(product, product.variants[0] || "Standard", quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  function handleOrderNow() {
    addItem(product, product.variants[0] || "Standard", quantity);
    router.push("/panier");
  }

  return (
    <>
      {/* =====================================================================
          DESKTOP (>= 1200px) — Frame Figma 1512 x 982 (1:969)
          Bande verticale Subtract traversant sous le Header translucide
         ===================================================================== */}
      <div className="relative hidden min-h-screen w-full flex-col justify-between overflow-hidden bg-fond desktop:-mt-[71px] desktop:flex desktop:pt-[71px]">
        {/* Bande verticale degradee signature derriere le produit (Subtract 267 x 1015 @(623,-17)) */}
        {bandBg && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[17px] -top-[17px] left-1/2 z-0 w-[267px] -translate-x-1/2"
          >
            <Image
              src={bandBg}
              alt=""
              fill
              priority
              sizes="267px"
              className="object-cover"
            />
          </div>
        )}

        <div className="relative z-10 mx-auto flex w-full max-w-[1512px] flex-1 flex-col justify-between px-10 pb-[48px] pt-[68px] xl:px-[114px]">
          {/* Grille 3 colonnes : 350px | Centre fluide | 350px */}
          <div className="grid grid-cols-[350px_minmax(0,1fr)_350px] items-start gap-8">
            {/* COLONNE GAUCHE (350px) */}
            <div className="flex flex-col gap-[36px]">
              <div className="flex flex-col gap-[24px]">
                {/* Retour (arrow-left + Retour 16px SemiBold) */}
                <Link
                  href="/boutique"
                  className="inline-flex w-fit items-center gap-[8px] text-[16px] font-semibold leading-[19.5px] text-encre transition-opacity hover:opacity-70"
                >
                  <ArrowLeftIcon size={28} />
                  <span>Retour</span>
                </Link>

                {/* Badge + Titre */}
                <div className="flex flex-col items-start gap-[16px]">
                  <span className="inline-flex h-[32px] items-center rounded-[48px] bg-surface px-[18px] py-[6px] text-[16px] font-normal leading-[19.5px] text-encre">
                    {product.gammeLabel}
                  </span>
                  <h1 className="text-[48px] font-light leading-[58.5px] text-encre">
                    {product.displayNameDesktop}
                  </h1>
                </div>

                {/* Accordeons Desktop */}
                <div className="flex flex-col gap-[10px]">
                  {/* Accordeon 1 : Public cible */}
                  <div className="flex flex-col gap-[10px]">
                    <button
                      type="button"
                      onClick={() =>
                        setDesktopAccordion((prev) =>
                          prev === "public" ? null : "public"
                        )
                      }
                      aria-expanded={desktopAccordion === "public"}
                      className="flex w-full items-center justify-between gap-[24px] text-left"
                    >
                      <span
                        className={`text-[16px] leading-[19.5px] transition-colors ${
                          desktopAccordion === "public"
                            ? "font-semibold text-encre"
                            : "font-normal text-encre-70"
                        }`}
                      >
                        Public cible
                      </span>
                      {desktopAccordion === "public" ? (
                        <MinusIcon size={18} className="shrink-0 text-encre" />
                      ) : (
                        <PlusIcon
                          size={18}
                          className="shrink-0 text-encre-70"
                        />
                      )}
                    </button>
                    {desktopAccordion === "public" && (
                      <p className="animate-figma-fade text-[16px] font-normal leading-[20.8px] text-encre">
                        {product.publicCibleDesktop}
                      </p>
                    )}
                  </div>

                  <hr className="border-t border-[#E9E9E9]" />

                  {/* Accordeon 2 : La gamme */}
                  <div className="flex flex-col gap-[10px]">
                    <button
                      type="button"
                      onClick={() =>
                        setDesktopAccordion((prev) =>
                          prev === "gamme" ? null : "gamme"
                        )
                      }
                      aria-expanded={desktopAccordion === "gamme"}
                      className="flex w-full items-center justify-between gap-[24px] text-left"
                    >
                      <span
                        className={`text-[16px] leading-[19.5px] transition-colors ${
                          desktopAccordion === "gamme"
                            ? "font-semibold text-encre"
                            : "font-normal text-encre-70"
                        }`}
                      >
                        {product.gammeLabel}
                      </span>
                      {desktopAccordion === "gamme" ? (
                        <MinusIcon size={18} className="shrink-0 text-encre" />
                      ) : (
                        <PlusIcon
                          size={18}
                          className="shrink-0 text-encre-70"
                        />
                      )}
                    </button>
                    {desktopAccordion === "gamme" && (
                      <p className="animate-figma-fade text-[16px] font-normal leading-[20.8px] text-encre">
                        {product.gammeDescription}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bouton Commander maintenant (231 x 48, rgba(34,34,34,0.8), r:12px) */}
              <div>
                <button
                  type="button"
                  onClick={handleOrderNow}
                  className="inline-flex h-[48px] min-w-[231px] items-center justify-center rounded-[12px] bg-encre-80 px-[16px] py-[12px] text-[16px] font-semibold leading-[24px] text-blanc transition-colors duration-150 ease-out hover:bg-encre"
                >
                  Commander maintenant
                </button>
              </div>
            </div>

            {/* COLONNE CENTRALE (Produit 3D Figma 122:30038 500x503 -> instance 122:30039 530x530) */}
            <div className="flex flex-col items-center">
              <div
                key={activeImageSrc}
                className="animate-figma-fade flex h-[503px] w-full max-w-[500px] items-start justify-center overflow-visible"
              >
                <Product3DPreview
                  src={activeImageSrc}
                  alt={`${product.name} — ${galleryThumbs[activeThumb]?.label ?? "Vue principale"}`}
                  priority
                  sizes="460px"
                  className="-mt-[13.5px] h-[530px] w-[530px] shrink-0"
                />
              </div>
            </div>

            {/* COLONNE DROITE (350px) */}
            <div className="flex flex-col gap-[36px]">
              <div className="flex flex-col gap-[24px]">
                {/* PRIX : + Montant sur 2 lignes */}
                <div className="flex flex-col gap-[16px]">
                  <span className="text-[24px] font-light leading-[29.3px] text-encre">
                    PRIX :
                  </span>
                  <div className="text-[48px] font-light leading-[58.5px] text-encre">
                    <div>{product.priceNumber}</div>
                    <div>XOF</div>
                  </div>
                </div>

                {/* Tableau des caracteristiques (1:997 max-h 222px) + voile degrade Figma (1:1041) */}
                <div className="relative flex flex-col">
                  <div
                    className={`flex flex-col gap-[10px] overflow-hidden transition-[max-height] duration-300 ease-out ${
                      hasMoreSpecs && !showAllSpecs
                        ? "max-h-[222px]"
                        : "max-h-[900px]"
                    }`}
                  >
                    {product.desktopSpecs.map((spec, idx) => (
                      <React.Fragment key={spec.label}>
                        <div className="flex items-start justify-between gap-[24px] text-[14px] leading-[17.1px] text-encre">
                          <span className="shrink-0 font-normal">
                            {spec.label}
                          </span>
                          <span className="text-right font-semibold">
                            {spec.value}
                          </span>
                        </div>
                        {idx < product.desktopSpecs.length - 1 && (
                          <hr className="border-t border-[#E9E9E9]" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  {/* Voir Plus exact Figma (1:1041) : 350x60, y=207 (-15px), linear-gradient(180deg, rgba(248,248,248,0.8) 0%, #F8F8F8 100%) */}
                  {hasMoreSpecs && (
                    <button
                      type="button"
                      onClick={() => setShowAllSpecs((prev) => !prev)}
                      className={`relative z-10 flex w-full items-end justify-between text-[16px] font-semibold leading-[19.5px] text-encre transition-opacity hover:opacity-75 ${
                        showAllSpecs
                          ? "mt-3 h-[38px] border-t border-[#E9E9E9] pt-2"
                          : "-mt-[15px] h-[60px] bg-[linear-gradient(180deg,rgba(248,248,248,0.8)_0%,#F8F8F8_100%)]"
                      }`}
                    >
                      <span>{showAllSpecs ? "Voir Moins" : "Voir Plus"}</span>
                      <ChevronDownIcon
                        size={16}
                        className={`transition-transform duration-200 ${
                          showAllSpecs ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
              </div>

              {/* Quantite pilule + Ajouter au panier */}
              <div className="flex items-center gap-[16px]">
                <div className="inline-flex h-[48px] items-center gap-[14px] rounded-full border border-ligne bg-fond/80 p-[5px]">
                  <button
                    type="button"
                    aria-label="Diminuer la quantité"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre transition-colors hover:border-encre"
                  >
                    <MinusIcon size={14} />
                  </button>
                  <span className="min-w-[20px] text-center text-[16px] font-semibold leading-[24px] text-encre">
                    {qtyFormatted}
                  </span>
                  <button
                    type="button"
                    aria-label="Augmenter la quantité"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-ligne bg-blanc text-encre transition-colors hover:border-encre"
                  >
                    <PlusIcon size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex h-[48px] flex-1 items-center justify-center gap-2 rounded-[12px] border border-encre bg-transparent px-[16px] py-[12px] text-[16px] font-semibold leading-[24px] text-encre transition-colors duration-150 ease-out hover:bg-surface"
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
          </div>

          {/* Barre basse Desktop : Precedent | 4 Vignettes 88x88 (Vignette 1 = Produit 3D interactif) | Suivant */}
          <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-6">
            <Link
              href={`/boutique/${prevProduct.slug}`}
              className="group inline-flex w-fit items-center gap-[10px] text-[16px] font-light leading-[19.5px] text-encre transition-opacity hover:opacity-75"
            >
              <ChevronLeftIcon
                size={16}
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              <span>{prevProduct.displayNameDesktop}</span>
            </Link>

            <div className="flex items-center gap-[24px]">
              {galleryThumbs.map((thumb, index) => {
                const isActive = activeThumb === index;
                const isPrimary3D = index === 0;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveThumb(index)}
                    aria-label={thumb.label}
                    aria-pressed={isActive}
                    className={`shadow-figma-card relative flex h-[88px] w-[88px] items-center justify-center rounded-[16px] bg-blanc p-[14px] transition-all duration-200 ease-out hover:-translate-y-0.5 ${
                      isActive && index !== 0
                        ? "ring-1 ring-encre/60"
                        : "hover:ring-1 hover:ring-encre/20"
                    }`}
                  >
                    {isPrimary3D ? (
                      <div className="relative h-[60px] w-[60px] overflow-visible">
                        <Product3DPreview
                          src={thumb.src}
                          alt={`${product.name} — ${thumb.label}`}
                          priority
                          sizes="64px"
                          className="-ml-[1.8px] -mt-[1.8px] h-[63.6px] w-[63.6px]"
                        />
                      </div>
                    ) : (
                      <div className="relative h-[60px] w-[60px]">
                        <Image
                          src={thumb.src}
                          alt={`${product.name} — ${thumb.label}`}
                          fill
                          sizes="60px"
                          className="object-contain"
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <Link
              href={`/boutique/${nextProduct.slug}`}
              className="group inline-flex w-fit items-center justify-self-end gap-[10px] text-[16px] font-light leading-[19.5px] text-encre transition-opacity hover:opacity-75"
            >
              <span>{nextProduct.displayNameDesktop}</span>
              <ChevronRightIcon
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLETTE (< 1200px) — Frames Figma M · Produit (390) & T · Produit (768)
         ===================================================================== */}
      <div className="flex flex-1 flex-col bg-fond pb-[112px] md:pb-[64px] desktop:hidden">
        {/* Fil d'Ariane */}
        <div className="mx-auto w-full max-w-[768px] px-[20px] pt-[20px] md:px-[40px]">
          <Link
            href="/boutique"
            className="inline-flex items-center gap-[8px] text-[14px] font-normal leading-[21px] text-encre-70 transition-colors hover:text-encre"
          >
            <ArrowLeftIcon size={18} className="text-encre" />
            <span>Boutique · {product.breadcrumbGamme}</span>
          </Link>
        </div>

        {/* Galerie principale + 4 miniatures reelles */}
        <div className="mx-auto flex w-full max-w-[768px] flex-col items-center gap-[16px] px-[20px] pt-[16px] md:px-[40px]">
          <div className="relative flex aspect-square w-full max-w-[350px] items-center justify-center overflow-hidden rounded-[39px] bg-blanc p-[28px] md:max-w-[480px] md:rounded-[53px]">
            {/* Bande coloree centree */}
            {bandBg && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-[38%] -translate-x-1/2 opacity-90"
              >
                <Image
                  src={bandBg}
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            )}
            <Product3DPreview
              key={`mobile-${activeImageSrc}`}
              src={activeImageSrc}
              alt={product.name}
              priority
              sizes="(max-width: 767px) 280px, 380px"
              className="relative z-10 h-full w-full"
              imageWrapperClassName="h-[82%] w-[82%]"
              shadowClassName="bottom-2 h-[18px] w-[60%] blur-[12px]"
            />
          </div>

          {/* 4 vignettes reelles */}
          <div className="flex items-center justify-center gap-[12px] md:gap-[16px]">
            {galleryThumbs.map((thumb, index) => {
              const isActive = activeThumb === index;
              return (
                <button
                  key={`m-${thumb.id}`}
                  type="button"
                  onClick={() => setActiveThumb(index)}
                  aria-label={thumb.label}
                  aria-pressed={isActive}
                  className={`shadow-figma-card relative flex h-[68px] w-[68px] items-center justify-center rounded-[14px] bg-blanc p-[10px] transition-all md:h-[80px] md:w-[80px] md:rounded-[16px] ${
                    isActive ? "ring-1 ring-encre/60" : ""
                  }`}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={thumb.src}
                      alt={`${product.name} — ${thumb.label}`}
                      fill
                      sizes="60px"
                      className="object-contain"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Informations produit & CTA Tablette */}
        <div className="mx-auto flex w-full max-w-[768px] flex-col gap-[24px] px-[20px] pt-[24px] md:px-[40px]">
          <div className="flex flex-col gap-[10px]">
            <span className="inline-flex w-fit items-center rounded-full bg-surface px-[14px] py-[4px] text-[12px] font-normal text-encre">
              {product.gammeLabel}
            </span>
            <h1 className="text-[32px] font-light leading-[38px] text-encre md:text-[40px] md:leading-[46px]">
              {product.displayNameDesktop}
            </h1>
            <p className="text-[14px] leading-[21px] text-encre-70">
              {product.mobileSubtitle}
            </p>
          </div>

          {/* Prix + AS Pay */}
          <div className="flex flex-col gap-[6px]">
            <span className="text-[28px] font-semibold leading-[34px] text-encre md:text-[32px]">
              {product.priceFormatted}
            </span>
            <Link
              href="/as-pay"
              className="text-[13px] font-normal text-encre-70 underline-offset-4 hover:text-encre hover:underline"
            >
              Ou dès{" "}
              <strong className="font-semibold text-encre">
                {product.asPayMonthly6} / mois
              </strong>{" "}
              en 6 fois avec AS Pay
            </Link>
          </div>

          {/* Actions Tablette (masquees sur Mobile car barre fixe en bas) */}
          <div className="hidden items-center gap-[12px] md:flex">
            <div className="inline-flex h-[48px] items-center gap-[12px] rounded-full border border-ligne bg-blanc p-[5px]">
              <button
                type="button"
                aria-label="Diminuer la quantité"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-ligne text-encre"
              >
                <MinusIcon size={14} />
              </button>
              <span className="min-w-[20px] text-center text-[15px] font-semibold text-encre">
                {qtyFormatted}
              </span>
              <button
                type="button"
                aria-label="Augmenter la quantité"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-ligne text-encre"
              >
                <PlusIcon size={14} />
              </button>
            </div>
            <button
              type="button"
              onClick={handleOrderNow}
              className="inline-flex h-[48px] flex-1 items-center justify-center rounded-[12px] bg-encre px-[20px] text-[15px] font-semibold text-blanc"
            >
              Commander maintenant
            </button>
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-[12px] border border-encre bg-blanc px-[18px] text-[15px] font-semibold text-encre"
            >
              <CartIcon size={16} />
              <span>{added ? "Ajouté" : "Panier"}</span>
            </button>
          </div>

          {/* Caracteristiques techniques */}
          <div className="flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[20px]">
            <h2 className="text-[16px] font-semibold text-encre">
              Caractéristiques techniques
            </h2>
            <div className="flex flex-col gap-[10px]">
              {mobileSpecs.map((spec, idx) => (
                <React.Fragment key={`m-spec-${spec.label}`}>
                  <div className="flex items-start justify-between gap-[16px] text-[13px] leading-[18px]">
                    <span className="shrink-0 text-encre-70">{spec.label}</span>
                    <span className="text-right font-semibold text-encre">
                      {spec.value}
                    </span>
                  </div>
                  {idx < mobileSpecs.length - 1 && (
                    <hr className="border-t border-[#E9E9E9]" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Accordeons Mobile & Tablette */}
          <div className="flex flex-col divide-y divide-[#E9E9E9] rounded-[20px] bg-blanc px-[20px]">
            <div className="py-[16px]">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordions((s) => ({ ...s, pourQui: !s.pourQui }))
                }
                className="flex w-full items-center justify-between text-left text-[15px] font-semibold text-encre"
              >
                <span>Pour qui ?</span>
                {mobileAccordions.pourQui ? (
                  <MinusIcon size={16} />
                ) : (
                  <PlusIcon size={16} />
                )}
              </button>
              {mobileAccordions.pourQui && (
                <p className="pt-[10px] text-[14px] leading-[21px] text-encre-70">
                  {product.pourQuiMobile}
                </p>
              )}
            </div>

            <div className="py-[16px]">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordions((s) => ({
                    ...s,
                    livraison: !s.livraison,
                  }))
                }
                className="flex w-full items-center justify-between text-left text-[15px] font-semibold text-encre"
              >
                <span>Livraison &amp; garantie</span>
                {mobileAccordions.livraison ? (
                  <MinusIcon size={16} />
                ) : (
                  <PlusIcon size={16} />
                )}
              </button>
              {mobileAccordions.livraison && (
                <div className="flex items-start gap-2.5 pt-[10px] text-[14px] leading-[21px] text-encre-70">
                  <TruckIcon size={16} className="mt-1 shrink-0 text-encre" />
                  <ShieldCheckIcon
                    size={16}
                    className="mt-1 shrink-0 text-encre"
                  />
                  <span>{product.livraisonGarantie}</span>
                </div>
              )}
            </div>

            <div className="py-[16px]">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordions((s) => ({ ...s, boite: !s.boite }))
                }
                className="flex w-full items-center justify-between text-left text-[15px] font-semibold text-encre"
              >
                <span>Dans la boîte</span>
                {mobileAccordions.boite ? (
                  <MinusIcon size={16} />
                ) : (
                  <PlusIcon size={16} />
                )}
              </button>
              {mobileAccordions.boite && (
                <p className="pt-[10px] text-[14px] leading-[21px] text-encre-70">
                  {product.dansLaBoite}
                </p>
              )}
            </div>
          </div>

          {/* Navigation Precedent / Suivant */}
          <div className="flex items-center justify-between pt-2 text-[14px]">
            <Link
              href={`/boutique/${prevProduct.slug}`}
              className="inline-flex items-center gap-1.5 text-encre-70 hover:text-encre"
            >
              <ChevronLeftIcon size={14} />
              <span>{prevProduct.displayNameDesktop}</span>
            </Link>
            <Link
              href={`/boutique/${nextProduct.slug}`}
              className="inline-flex items-center gap-1.5 text-encre-70 hover:text-encre"
            >
              <span>{nextProduct.displayNameDesktop}</span>
              <ChevronRightIcon size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Barre d'achat fixe Mobile (390 x 90) */}
      <div className="bg-figma-fade-bottom shadow-figma-bar-top fixed inset-x-0 bottom-0 z-40 flex h-[90px] items-center justify-between gap-[12px] border-t border-[#E9E9E9] px-[20px] pb-[22px] pt-[14px] backdrop-blur-md md:hidden">
        <div className="flex flex-col">
          <span className="text-[11px] font-normal text-encre-70">Prix</span>
          <span className="text-[16px] font-semibold text-encre">
            {product.priceFormatted}
          </span>
        </div>

        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label="Ajouter au panier"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border border-encre bg-blanc text-encre"
          >
            {added ? <CheckIcon size={18} /> : <CartIcon size={18} />}
          </button>
          <button
            type="button"
            onClick={handleOrderNow}
            className="inline-flex h-[44px] items-center justify-center rounded-[10px] bg-encre px-[18px] text-[14px] font-semibold text-blanc"
          >
            Commander
          </button>
        </div>
      </div>
    </>
  );
}
