import Image from "next/image";
import {
  CategoryPill,
  EnSavoirPlusButton,
  PrimaryButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";

export function TechnologySection() {
  return (
    <section id="technologie" className="overflow-x-clip bg-[#F8F8F8] px-5 pb-[80px] pt-[70px] md:pb-[100px] md:pt-[110px] md:max-xl:px-[30px] md:max-xl:pt-[60px] md:max-xl:pb-[64px] xl:px-0 xl:pb-[110px] xl:pt-[150px]">
      <div className="mx-auto max-w-[1324px] md:px-3 md:max-xl:px-0 xl:px-0">
        <div className="hidden items-center justify-between gap-4 md:flex md:max-xl:!hidden">
          <CategoryPill>La Technologie</CategoryPill>
          <EnSavoirPlusButton href="/boutique" />
        </div>

        <div className="mt-[28px] grid items-center gap-10 md:mt-[34px] md:grid-cols-[0.9fr_1.1fr] md:items-end lg:grid-cols-[460px_1fr] md:max-xl:mt-[24px] md:max-xl:!grid-cols-1 md:max-xl:gap-[24px] xl:grid-cols-[540px_1fr]">
          <div className="order-2 md:order-1 md:max-xl:order-2 md:max-xl:mt-[-29px]">
            <h2 className="text-[clamp(40px,9.8vw,48px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222] md:max-xl:text-[clamp(60px,8.75vw,76px)] xl:text-[clamp(60px,6.35vw,96px)]">
              SANS{" "}
              <br className="hidden xl:block" />
              LIMITES.
            </h2>
            <p className="mt-[28px] max-w-[460px] text-[15px] font-normal leading-[1.42] text-[#222222] sm:text-[17px] md:mt-[40px] md:text-[20px] md:max-xl:!max-w-none md:max-xl:!mt-[26px] md:max-xl:!text-[24px] md:max-xl:!leading-[1.5] md:max-xl:!text-[#737373]">
              Conçu au cœur de l’innovation, Asuka Spirit fusionne puissance brute et design raffiné pour créer les outils de demain, accessibles dès aujourd’hui.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 md:hidden md:max-xl:!mt-[25px] md:max-xl:!flex md:max-xl:!gap-x-[24px]">
              <PrimaryButton
                href="/boutique"
                className="h-[48px] min-w-[190px] !rounded-[12px] !px-4 !text-[14px] md:max-xl:!h-[60px] md:max-xl:!min-w-[245px] md:max-xl:!rounded-[14px] md:max-xl:!px-6 md:max-xl:!text-[16px]"
              >
                Découvrir la gamme
              </PrimaryButton>
              <TextArrowLink href="/boutique" className="md:max-xl:!text-[18px]">En savoir plus</TextArrowLink>
            </div>
          </div>

          <div className="relative order-1 h-[110px] sm:h-[140px] md:order-2 md:mb-[28px] md:h-[160px] lg:mb-[38px] md:max-xl:order-1 md:max-xl:mb-0 md:max-xl:h-[124px] xl:mb-[46px] xl:h-[190px]">
            <div className="relative h-full w-full md:max-w-[680px] lg:max-w-[820px] md:max-xl:!max-w-none md:max-xl:!w-[calc(100%+10px)] md:max-xl:overflow-x-clip md:max-xl:overflow-y-visible xl:max-w-[960px]">
              <Image
                src="/images/technology/laptop-profile.png"
                alt="Vue filaire de profil d’un ordinateur portable ASUKA"
                width={4096}
                height={4096}
                loading="eager"
                sizes="(max-width: 768px) 100vw, 960px"
                className="technology-laptop-profile pointer-events-none absolute left-0 top-1/2 h-auto w-full -translate-y-1/2 scale-x-[-1] object-contain md:max-xl:!left-[1px] md:max-xl:!top-[calc(50%-34px)] md:max-xl:!w-[min(180%,1520px)] md:max-xl:!max-w-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
