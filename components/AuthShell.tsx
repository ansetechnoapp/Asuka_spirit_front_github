import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AsukaLockup } from "@/components/Icons";
import { Product3DPreview } from "@/components/Product3DPreview";
import { AUTH_VISUAL_ASSETS } from "@/data/figma-assets";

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
          href="/boutique"
          aria-label="ASUKA SPIRIT — Accueil"
          className="relative z-10 inline-flex w-fit items-center transition-opacity hover:opacity-75"
        >
          <AsukaLockup className="h-[37px] w-auto" />
        </Link>

        {/* Carte produit découpée Subtract (350 x 243) */}
        <div className="relative z-10 mx-auto mt-1 h-[225px] w-full max-w-[360px]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[192px]">
            <Image
              src={AUTH_VISUAL_ASSETS.cardSubtractMobile}
              alt=""
              fill
              priority
              sizes="360px"
              className="object-contain object-left-top"
            />
          </div>

          <div className="relative z-10 flex h-full items-center justify-between pl-[22px] pr-[6px] pt-[12px]">
            <div className="flex max-w-[155px] flex-col gap-[8px]">
              <span className="text-[22px] font-light leading-[26px] text-encre">
                REVO
                <br />
                CORP 5
              </span>
              <span className="text-[12px] font-normal leading-[15px] text-encre/80">
                L&apos;ordinateur de bureau réinventé
              </span>
              <Link
                href="/boutique/revo-corp-5"
                className="mt-1 inline-flex h-[32px] w-fit items-center justify-center rounded-[10px] bg-encre-80 px-[12px] text-[12px] font-semibold text-blanc transition-colors hover:bg-encre"
              >
                Commander
              </Link>
            </div>

            <div className="relative h-[184px] w-[170px] shrink-0 translate-y-[14px]">
              <Image
                src="/assets/products/revo-corp-5.png"
                alt="REVO CORP 5"
                fill
                priority
                sizes="170px"
                className="object-contain drop-shadow-[0_14px_18px_rgba(0,0,0,0.22)]"
              />
            </div>
          </div>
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
          href="/boutique"
          aria-label="ASUKA SPIRIT — Accueil"
          className="relative z-10 inline-flex w-fit items-center transition-opacity hover:opacity-75"
        >
          <AsukaLockup className="h-[47px] w-auto" />
        </Link>

        {/* Visuel produit REVO CORP 5 sur forme découpée Subtract (588 x 408) */}
        <div className="relative z-10 my-6 h-[380px] w-full max-w-[588px] self-center">
          {/* Forme Subtract translucide/dégradée (583 x 322) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[322px]">
            <Image
              src={AUTH_VISUAL_ASSETS.cardSubtractDesktop}
              alt=""
              fill
              priority
              sizes="588px"
              className="object-contain object-left-top"
            />
          </div>

          {/* Contenu gauche + Produit 3D à droite */}
          <div className="relative z-10 flex h-full items-center justify-between pl-[56px] pr-[8px] pt-[36px] xl:pl-[84px]">
            <div className="flex w-[184px] shrink-0 flex-col gap-[22px]">
              <div className="flex flex-col gap-[14px]">
                <h2 className="text-[34px] font-light leading-[42px] text-encre xl:text-[36px] xl:leading-[43.9px]">
                  REVO
                  <br />
                  CORP 5
                </h2>
                <p className="text-[15px] font-normal leading-[19.5px] text-encre xl:text-[16px]">
                  L&apos;ordinateur de bureau réinventé
                </p>
              </div>
              <Link
                href="/boutique/revo-corp-5"
                className="inline-flex h-[48px] w-fit items-center justify-center rounded-[12px] bg-encre-80 px-[16px] py-[12px] text-[16px] font-semibold leading-[24px] text-blanc transition-colors duration-150 hover:bg-encre"
              >
                Commander
              </Link>
            </div>

            <Product3DPreview
              src="/assets/products/revo-corp-5.png"
              alt="REVO CORP 5"
              priority
              sizes="310px"
              className="h-[330px] w-[300px] shrink-0 translate-y-[26px]"
              imageWrapperClassName="h-[275px] w-[275px]"
              shadowClassName="bottom-3 h-[18px] w-[190px] blur-[10px]"
            />
          </div>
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
