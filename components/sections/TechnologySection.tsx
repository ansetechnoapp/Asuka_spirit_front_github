import Image from "next/image";
import {
  CategoryPill,
  EnSavoirPlusButton,
  PrimaryButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";

export function TechnologySection() {
  return (
    <section
      id="technologie"
      className="overflow-x-clip bg-[#F8F8F8] px-[24px] py-[48px] md:px-[40px] md:py-[48px] xl:px-0 xl:pb-[110px] xl:pt-[150px]"
    >
      <div className="relative mx-auto w-full max-w-[520px] md:max-w-[740px] xl:max-w-[1324px]">
        {/* En-tete Desktop uniquement */}
        <div className="hidden xl:block">
          <CategoryPill>La Technologie</CategoryPill>
          <div className="xl:absolute xl:right-0 xl:top-0">
            <EnSavoirPlusButton href="/boutique" />
          </div>
        </div>

        <div className="flex flex-col gap-[18px] xl:mt-[16px] xl:block">
          {/* Texte */}
          <div className="order-2 flex flex-col gap-[18px] xl:relative xl:z-10 xl:block xl:max-w-[461px]">
            <h2 className="text-[40px] font-light leading-[1.05] tracking-normal text-[#222222] md:text-[64px] xl:text-[clamp(60px,6.35vw,96px)] xl:leading-[1.03] xl:tracking-[-0.01em]">
              SANS{" "}
              <br className="hidden xl:block" />
              LIMITES.
            </h2>

            <p className="text-[16px] font-normal leading-[1.5] text-[#222222]/70 md:text-[20px] md:font-light xl:mt-[32px] xl:max-w-[461px] xl:text-[20px] xl:font-normal xl:leading-[1.42] xl:text-[#222222]">
              Conçu au cœur de l’innovation, Asuka Spirit fusionne puissance brute et design raffiné pour créer les outils de demain, accessibles dès aujourd’hui.
            </p>

            {/* CTA Mobile & Tablette — Figma 66:11030 / 66:10805 (Bouton Medium 196x48 + Lien 14px) */}
            <div className="flex flex-wrap items-center gap-x-[20px] gap-y-2 xl:hidden">
              <PrimaryButton
                href="/boutique"
                className="!h-[48px] !min-w-[196px] !rounded-[12px] !bg-[#222222]/80 !px-[16px] !text-[16px] !font-semibold !leading-[24px] !tracking-[-0.02em] hover:!bg-[#222222]"
              >
                Découvrir la gamme
              </PrimaryButton>
              <TextArrowLink
                href="/boutique"
                className="!min-h-0 !text-[14px] !font-semibold !leading-[1.5] [&>svg]:h-[16px] [&>svg]:w-[16px]"
              >
                En savoir plus
              </TextArrowLink>
            </div>
          </div>

          {/* Visuel Sans limites — Mobile (342x61.66 r:20) & Tablette (688x124.04 r:28) */}
          <div className="relative order-1 aspect-[342/61.66] w-full overflow-hidden rounded-[20px] md:rounded-[28px] xl:hidden">
            <Image
              src="/images/technology/laptop-profile.png"
              alt="Vue filaire de profil d’un ordinateur portable ASUKA"
              width={4096}
              height={4096}
              loading="eager"
              sizes="(max-width: 767px) 92vw, 740px"
              className="pointer-events-none absolute left-0 top-1/2 h-auto w-[176.5%] max-w-none -translate-y-1/2 scale-x-[-1] object-contain"
            />
          </div>

          {/* Visuel Sans limites — Desktop (>= 1280px, Figma 1:45: 1576x161, x=619, y=1792) */}
          <div className="pointer-events-none hidden xl:block">
            <Image
              src="/images/technology/laptop-profile.png"
              alt="Vue filaire de profil d’un ordinateur portable ASUKA"
              width={4096}
              height={4096}
              loading="eager"
              sizes="1615px"
              className="pointer-events-none absolute left-[525px] top-[248px] h-auto w-[1615px] max-w-none -translate-y-1/2 scale-x-[-1] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
