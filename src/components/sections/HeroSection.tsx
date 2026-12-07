import Image from "next/image";
import {
  CategoryPill,
  PrimaryButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";

// Keep centered bounds on whole CSS pixels to avoid fractional antialias seams.
function pixelSnappedCenterStyle(maxWidth: number) {
  const width = `round(down, min(100%, ${maxWidth}px), 1px)`;
  const margin = `calc((100% - ${width}) / 2)`;

  return {
    width,
    left: `calc(round(nearest, ${margin}, 1px) - ${margin})`,
  };
}

export function HeroSection() {
  return (
    <section id="ordinateurs" className="relative overflow-hidden bg-[#F8F8F8] px-5 pb-14 pt-[48px] md:pb-16 md:pt-[70px] md:max-xl:px-[40px] xl:px-0">
      <div
        className="relative mx-auto max-w-[1512px] text-center"
        style={pixelSnappedCenterStyle(1512)}
      >
        <div className="pointer-events-none absolute left-[3%] top-[84px] h-[56px] w-[56px] max-[450px]:left-0 max-[450px]:top-[-32px] max-[450px]:h-9 max-[450px]:w-9 md:max-xl:left-[10%] md:max-xl:top-[-44px] md:max-xl:h-[64px] md:max-xl:w-[64px] lg:left-[9%] lg:h-[80px] lg:w-[80px] xl:left-[16.6%] xl:top-[102px] xl:h-[92px] xl:w-[92px]">
          <Image
            src="/images/hero/visagecoeur.gif"
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full rotate-[15deg] object-contain"
          />
        </div>

        <div className="pointer-events-none absolute right-[3%] top-[302px] h-[54px] w-[50px] md:max-xl:right-[8%] md:max-xl:top-[320px] md:max-xl:h-[72px] md:max-xl:w-[66px] lg:right-[9%] lg:top-[190px] lg:h-[78px] lg:w-[72px] xl:right-[16.3%] xl:top-[207px] xl:h-[91px] xl:w-[82px]">
          <Image
            src="/images/hero/biceps.gif"
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full -rotate-[15deg] object-contain"
          />
        </div>

        <CategoryPill className="md:max-xl:!h-[26px] md:max-xl:!px-4 md:max-xl:!text-[12px]">
          <span className="hidden xl:inline">
            Édition <span className="text-[#F88131]">2026</span> : La Puissance Maîtrisée
          </span>
          <span className="inline md:hidden">Nouveau · Shango R pro</span>
          <span className="hidden md:max-xl:inline">Nouveau - Shango R pro</span>
        </CategoryPill>

        <h1 className="mx-auto mt-[28px] max-w-[900px] text-[clamp(38px,6.35vw,96px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222] md:mt-[42px] md:max-xl:mt-[24px] md:max-xl:text-[clamp(64px,8.4vw,72px)]">
          L&apos;INNOVATION
          <br className="md:hidden xl:block" />
          POUR{" "}
          <br className="hidden md:max-xl:block" />
          TOUS.
        </h1>

        <p className="mx-auto mt-[28px] max-w-[680px] text-[15px] font-normal leading-[1.42] text-[#222222] sm:text-[17px] md:mt-[46px] md:text-[20px] md:max-xl:mt-[16px] md:max-xl:text-[20px]">
          Asuka Spirit n’est pas seulement une marque de technologie. Offrir l’excellence informatique mondiale aux esprits créatifs et professionnels qui refusent de faire des compromis.
        </p>

        <div className="mt-[28px] md:mt-[36px] md:max-xl:mt-[19px]">
          <PrimaryButton href="#produits" className="min-w-[220px] sm:min-w-[241px] md:max-xl:!h-[48px] md:max-xl:!min-w-[208px] md:max-xl:!rounded-[10px] md:max-xl:!px-4 md:max-xl:!text-[13px]">
            Découvrir les produits
          </PrimaryButton>
        </div>

        <div
          className="relative mx-auto mt-[44px] max-w-[1344px] md:mt-[68px] md:max-xl:mt-[58px]"
          style={pixelSnappedCenterStyle(1344)}
        >
          <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
            <defs>
              <clipPath id="hero-tablet-media-clip" clipPathUnits="objectBoundingBox">
                {/* Normalized path coordinates keep the asymmetric curves responsive. */}
                <path d="M .035 0 C .0157 0 0 .0224 0 .05 V .95 C 0 .9776 .0157 1 .035 1 H .685 C .7043 1 .72 .9776 .72 .95 V .80 C .72 .7724 .7357 .75 .755 .75 H .965 C .9843 .75 1 .7276 1 .70 V .05 C 1 .0224 .9843 0 .965 0 Z" />
              </clipPath>
              <clipPath id="hero-mobile-media-clip" clipPathUnits="objectBoundingBox">
                <path d="M .045 0 C .02 0 0 .0224 0 .05 V .95 C 0 .9776 .02 1 .045 1 H .68 C .71 1 .735 .9776 .735 .95 V .82 C .735 .792 .758 .77 .785 .77 H .955 C .98 .77 1 .7476 1 .72 V .05 C 1 .0224 .98 0 .955 0 Z" />
              </clipPath>
            </defs>
          </svg>
          <div className="hero-tablet-frame relative h-[260px] overflow-hidden rounded-[24px] bg-[#1D1B1A] sm:h-[380px] md:h-[500px] lg:h-[580px] md:max-xl:h-[489px] xl:h-[730px] xl:rounded-[36px]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute -inset-px object-cover object-[50%_35%] md:max-xl:object-[50%_55%]"
              style={{ width: "calc(100% + 2px)", height: "calc(100% + 2px)", maxWidth: "none" }}
              aria-label="Présentation SHANGO R PRO"
            >
              <source src="/images/hero/video-accueille.mp4" type="video/mp4" />
            </video>
            <Image
              src="/images/hero/ab17a551290560ab3bd4fd5f07fb4de4c9d12b2f.png"
              alt=""
              fill
              priority
              sizes="(max-width: 1344px) 100vw, 1344px"
              className="pointer-events-none object-cover object-left opacity-0 mix-blend-multiply"
            />
          </div>

          <div className="relative mt-5 rounded-[24px] bg-white p-6 text-left md:absolute md:-bottom-px md:-right-px md:mt-0 md:h-[300px] md:w-[270px] md:rounded-none md:rounded-tl-[36px] md:bg-[#F8F8F8] md:p-0 md:pl-[34px] md:pr-[16px] md:pt-[38px] lg:h-[340px] lg:w-[296px] lg:pl-[44px] lg:pt-[46px] md:max-xl:!relative md:max-xl:!bottom-auto md:max-xl:!right-auto md:max-xl:!mt-0 md:max-xl:!-mx-[12px] md:max-xl:!h-auto md:max-xl:!w-[calc(100%+24px)] md:max-xl:!rounded-none md:max-xl:!bg-[#F8F8F8] md:max-xl:!p-0 md:max-xl:!pt-[28px] xl:h-[393px] xl:w-[328px] xl:pl-[56px] xl:pr-[20px] xl:pt-[58px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[36px] right-0 hidden h-[37px] w-[36px] md:block md:max-xl:hidden"
              style={{
                background: "radial-gradient(circle at 0 0, transparent 35px, #F8F8F8 36px)",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 -left-[36px] hidden h-[36px] w-[37px] md:block md:max-xl:hidden"
              style={{
                background: "radial-gradient(circle at 0 0, transparent 35px, #F8F8F8 36px)",
              }}
            />

            <div className="xl:flex xl:w-[230px] xl:flex-col xl:gap-[23px]">
              <h2 className="text-[32px] font-light leading-[1.06] text-[#222222] md:text-[36px] lg:text-[42px] md:max-xl:!text-[56px] md:max-xl:!leading-[1.12] xl:text-[48px]">
                Shango R pro
              </h2>
              <p className="mt-3 text-[16px] font-normal leading-[1.35] text-[#222222] md:mt-4 md:text-[18px] md:max-xl:!mt-[24px] md:max-xl:!text-[25px] md:max-xl:!font-light md:max-xl:!leading-[1.5] md:max-xl:!text-[#737373] xl:mt-0 xl:text-[20px]">
                Conçue pour les professionnels qui ne transigent pas sur la puissance.
              </p>
              <div className="mt-5 md:mt-6 md:max-xl:mt-[28px] xl:mt-0">
                <TextArrowLink href="#produits" className="md:max-xl:!text-[18px]">
                  Découvrir le Shango R pro
                </TextArrowLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
