import Image from "next/image";
import {
  CategoryPill,
  PrimaryButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { HeroVideo } from "./HeroVideo";
import type { HeroPresentationProps } from "./hero.types";

export function HeroTablet({ data }: HeroPresentationProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F8F8]">
      {/* Bloc Hero — Figma T · Accueil (97:11330 / 66:10777 : pad 64/40/48/40, gap 20) */}
      <div className="relative mx-auto w-full max-w-[820px] px-[40px] pb-[48px] pt-[64px] text-center">
        {/* Heart-eyes (97:11331 : 69.1x69.1, rotate +30deg) */}
        <div className="pointer-events-none absolute left-[13.2%] top-[23px] h-[69px] w-[69px]">
          <Image
            src={data.decorations.heartSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full rotate-[30deg] object-contain"
          />
        </div>

        {/* Muscle (97:11332 : 78.8x78.8, rotate -30deg) */}
        <div className="pointer-events-none absolute right-[10.6%] top-[374px] h-[79px] w-[79px]">
          <Image
            src={data.decorations.bicepsSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full -rotate-[30deg] object-contain"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-[20px]">
          <CategoryPill className="!h-[26px] !px-[14px] !text-[12px] !font-semibold !leading-[1.2]">
            {data.badges.tablet}
          </CategoryPill>

          <h1 className="w-full text-[64px] font-light leading-[1.05] tracking-normal text-[#222222]">
            {data.title.firstLine} {data.title.connector}
            <br />
            {data.title.ending}
          </h1>

          <p className="w-full text-[20px] font-light leading-[1.5] text-[#222222]/70">
            {data.description}
          </p>

          <PrimaryButton
            href={data.primaryAction.href}
            className="!h-[48px] !min-w-[208px] !rounded-[12px] !bg-[#222222]/80 !px-[16px] !text-[16px] !font-semibold !leading-[24px] !tracking-[-0.02em] hover:!bg-[#222222]"
          >
            {data.primaryAction.label}
          </PrimaryButton>
        </div>
      </div>

      {/* Bloc Shango R pro — Figma T · Accueil (66:10786 : pad 8/40/48/40, gap 20) */}
      <div className="mx-auto flex w-full max-w-[820px] flex-col gap-[20px] px-[40px] pb-[48px] pt-[8px] text-left">
        <div className="relative aspect-[688/489] w-full overflow-hidden rounded-[28px]">
          <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
            <defs>
              <clipPath
                id="hero-tablet-media-clip"
                clipPathUnits="objectBoundingBox"
              >
                <path d="M .035 0 C .0157 0 0 .0224 0 .05 V .95 C 0 .9776 .0157 1 .035 1 H .685 C .7043 1 .72 .9776 .72 .95 V .80 C .72 .7724 .7357 .75 .755 .75 H .965 C .9843 .75 1 .7276 1 .70 V .05 C 1 .0224 .9843 0 .965 0 Z" />
              </clipPath>
            </defs>
          </svg>
          <div
            className="relative h-full w-full overflow-hidden bg-[#1D1B1A]"
            style={{ clipPath: "url(#hero-tablet-media-clip)" }}
          >
            <HeroVideo
              src={data.video.src}
              label={data.video.label}
              className="absolute -inset-px object-cover object-[50%_55%]"
              style={{
                width: "calc(100% + 2px)",
                height: "calc(100% + 2px)",
                maxWidth: "none",
              }}
            />
            <Image
              src={data.placeholderImageSrc}
              alt=""
              fill
              sizes="(max-width: 1279px) 740px, 688px"
              className="pointer-events-none object-cover object-left opacity-0 mix-blend-multiply"
            />
          </div>
        </div>

        <h2 className="text-[48px] font-light leading-[1.1] tracking-normal text-[#222222]">
          {data.product.title}
        </h2>

        <p className="text-[20px] font-light leading-[1.5] text-[#222222]/70">
          {data.product.description}
        </p>

        <div>
          <TextArrowLink
            href={data.product.actionHref}
            className="!min-h-0 !text-[14px] !font-semibold !leading-[1.5] [&>svg]:h-[16px] [&>svg]:w-[16px]"
          >
            {data.product.actionLabel}
          </TextArrowLink>
        </div>
      </div>
    </section>
  );
}
