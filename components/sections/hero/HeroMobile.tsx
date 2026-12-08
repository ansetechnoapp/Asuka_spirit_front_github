import Image from "next/image";
import {
  CategoryPill,
  PrimaryButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { HeroVideo } from "./HeroVideo";
import type { HeroPresentationProps } from "./hero.types";

export function HeroMobile({ data }: HeroPresentationProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F8F8]">
      {/* Bloc Hero — Figma M · Accueil (97:11334 / 66:11002 : pad 40/24/48/24, gap 20) */}
      <div className="relative mx-auto w-full max-w-[520px] px-[24px] pb-[48px] pt-[40px] text-center">
        {/* Heart-eyes (97:11335 : 45.5x45.5, rotate +30deg) */}
        <div className="pointer-events-none absolute left-[8.3%] top-[28px] h-[45.5px] w-[45.5px]">
          <Image
            src={data.decorations.heartSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full rotate-[30deg] object-contain"
          />
        </div>

        {/* Muscle (97:11336 : 51.9x51.9, rotate -30deg) */}
        <div className="pointer-events-none absolute right-[18px] top-[306px] h-[52px] w-[52px]">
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
            {data.badges.mobile}
          </CategoryPill>

          <h1 className="w-full text-[40px] font-light leading-[1.05] tracking-normal text-[#222222]">
            {data.title.firstLine}
            <br />
            {data.title.connector} {data.title.ending}
          </h1>

          <p className="w-full text-[16px] font-normal leading-[1.5] text-[#222222]/70">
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

      {/* Bloc Shango R pro — Figma M · Accueil (66:11011 : pad 8/24/48/24, gap 20) */}
      <div className="mx-auto flex w-full max-w-[520px] flex-col gap-[20px] px-[24px] pb-[48px] pt-[8px] text-left">
        <div className="relative aspect-[342/370] w-full overflow-hidden rounded-[20px]">
          <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
            <defs>
              <clipPath
                id="hero-mobile-media-clip"
                clipPathUnits="objectBoundingBox"
              >
                <path d="M .058 0 H .942 Q 1 0 1 .054 V .802 Q 1 .856 .942 .856 H .714 Q .656 .856 .656 .910 V .946 Q .656 1 .598 1 H .058 Q 0 1 0 .946 V .054 Q 0 0 .058 0 Z" />
              </clipPath>
            </defs>
          </svg>
          <div
            className="relative h-full w-full overflow-hidden bg-[#1D1B1A]"
            style={{ clipPath: "url(#hero-mobile-media-clip)" }}
          >
            <HeroVideo
              src={data.video.src}
              label={data.video.label}
              className="absolute -inset-px object-cover object-[50%_35%]"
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
              sizes="(max-width: 767px) 92vw, 520px"
              className="pointer-events-none object-cover object-left opacity-0 mix-blend-multiply"
            />
          </div>
        </div>

        <h2 className="text-[32px] font-light leading-[1.1] tracking-normal text-[#222222]">
          {data.product.title}
        </h2>

        <p className="text-[16px] font-normal leading-[1.5] text-[#222222]/70">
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
