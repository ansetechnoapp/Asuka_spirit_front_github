import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AsukaLockup } from "@/components/Icons";
import { Product3DPreview } from "@/components/Product3DPreview";
import { AUTH_VISUAL_ASSETS } from "@/data/figma-assets";

function AuthRevoCard({
  subtractSrc,
  sizes,
  interactive,
}: {
  subtractSrc: string;
  sizes: string;
  interactive: boolean;
}) {
  return (
    <div
      className="relative z-10 aspect-[588/408.2] w-full"
      style={{ containerType: "inline-size" }}
    >
      {/* Forme Subtract exacte Figma (0,0 582.7x321.8 dans 588x408.2 -> 99.10% x 78.83%) */}
      <div className="pointer-events-none absolute left-0 top-0 h-[78.83%] w-[99.10%]">
        <Image
          src={subtractSrc}
          alt=""
          fill
          priority
          sizes={sizes}
          className="object-fill"
        />
      </div>

      {/* Contenu texte + bouton Commander calés à 15.99% / 29.52% (Figma 93:11284) */}
      <div className="absolute left-[15.99%] top-[29.52%] z-20 flex w-[30.61%] flex-col">
        <h2 className="text-[6.12cqw] font-light uppercase leading-[7.48cqw] text-encre">
          REVO
          <br />
          CORP 5
        </h2>
        <p className="mt-[2.72cqw] text-[max(10px,2.72cqw)] font-normal leading-[max(12.5px,3.40cqw)] text-encre">
          L&apos;ordinateur de bureau réinventé
        </p>
        <Link
          href="/boutique/revo-corp-5"
          className="mt-[4.08cqw] inline-flex h-[8.16cqw] min-w-[22.62cqw] w-fit items-center justify-center rounded-[2.04cqw] bg-encre-80 px-[2.72cqw] text-[max(10px,2.72cqw)] font-semibold tracking-[-0.02em] text-blanc transition-colors duration-150 hover:bg-encre"
        >
          Commander
        </Link>
      </div>

      {/* Produit 3D REVO CORP 5 calé à 48.72% / 13.94% (Figma 122:29686 / 122:28886) */}
      <div className="absolute left-[48.72%] top-[13.94%] z-10 h-[86.06%] w-[51.28%]">
        {interactive ? (
          <Product3DPreview
            src="/assets/products/revo-corp-5.png"
            alt="REVO CORP 5"
            priority
            sizes="310px"
            className="h-full w-full"
          />
        ) : (
          <Image
            src="/assets/products/revo-corp-5.png"
            alt="REVO CORP 5"
            fill
            priority
            sizes="220px"
            className="object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.22)]"
          />
        )}
      </div>
    </div>
  );
}

/**
 * Mise en page split 100% conforme aux maquettes Figma :
 * - Desktop (1512 x 982, 66:12225) : Panneau visuel 700px à gauche avec dégradé Aurore,
 *   carte découpée Subtract REVO CORP 5 et témoignage + Formulaire centré 440px à droite.
 * - Mobile (390 x 910, 67:14001) : Bandeau visuel supérieur avec dégradé Aurore et carte Subtract.
 */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-fond text-encre desktop:flex-row desktop:gap-[24px] desktop:p-[24px]">
      {/* =====================================================================
          MOBILE & TABLETTE (< 1200px) — Bandeau visuel supérieur (M · Connexion)
         ===================================================================== */}
      <div className="relative flex flex-col gap-[12px] overflow-hidden px-[20px] pb-[28px] pt-[24px] md:px-[40px] desktop:hidden">
        {/* Fond dégradé bleu-violet Figma (M · Connexion > Visuel 67:14002) */}
        <Image
          src={AUTH_VISUAL_ASSETS.panelBg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover"
        />

        <Link
          href="/"
          aria-label="ASUKA SPIRIT — Accueil"
          className="relative z-10 inline-flex w-fit items-center transition-opacity hover:opacity-75"
        >
          <AsukaLockup className="h-[37px] w-auto" />
        </Link>

        {/* Carte produit découpée Subtract (350 x 243 sur mobile, 440px sur tablette) */}
        <div className="mx-auto mt-1 w-full max-w-[350px] md:max-w-[440px]">
          <AuthRevoCard
            subtractSrc={AUTH_VISUAL_ASSETS.cardSubtractMobile}
            sizes="(max-width: 767px) 350px, 440px"
            interactive={false}
          />
        </div>
      </div>

      {/* =====================================================================
          DESKTOP (>= 1200px) — Panneau visuel gauche (700 x 934, r:32px, p:56px)
         ===================================================================== */}
      <aside className="relative hidden w-[46%] max-w-[700px] shrink-0 flex-col justify-between overflow-hidden rounded-[32px] p-[48px] xl:p-[56px] desktop:flex">
        {/* Fond dégradé bleu-violet exact Figma (Panneau visuel 66:12226) */}
        <Image
          src={AUTH_VISUAL_ASSETS.panelBg}
          alt=""
          fill
          priority
          sizes="700px"
          className="pointer-events-none object-cover"
        />

        {/* Logo Marque (140 x 47) */}
        <Link
          href="/"
          aria-label="ASUKA SPIRIT — Accueil"
          className="relative z-10 inline-flex w-fit items-center transition-opacity hover:opacity-75"
        >
          <AsukaLockup className="h-[47px] w-auto" />
        </Link>

        {/* Visuel produit REVO CORP 5 sur forme découpée Subtract (588 x 408.2) */}
        <div className="my-6 w-full max-w-[588px] self-center">
          <AuthRevoCard
            subtractSrc={AUTH_VISUAL_ASSETS.cardSubtractDesktop}
            sizes="588px"
            interactive
          />
        </div>

        {/* Témoignage client en bas */}
        <div className="relative z-10 flex flex-col gap-[20px]">
          <p className="text-[22px] font-normal leading-[29px] text-encre xl:text-[24px] xl:leading-[31.2px]">
            « Mes commandes, mes garanties et mes appareils au même endroit. Je
            ne cherche plus rien. »
          </p>
          <div className="flex items-center gap-[14px]">
            <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-encre text-[14px] font-semibold text-blanc">
              AS
            </span>
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold leading-[21px] text-encre">
                Aïssatou S.
              </span>
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                Cliente Asuka depuis 2023
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* =====================================================================
          COLONNE DROITE — Formulaire centré (max-w 440px)
         ===================================================================== */}
      <main className="flex flex-1 flex-col items-center justify-center px-[20px] pb-[40px] pt-[28px] md:px-[40px] desktop:p-[48px]">
        <div className="w-full max-w-[440px]">{children}</div>
      </main>
    </div>
  );
}
