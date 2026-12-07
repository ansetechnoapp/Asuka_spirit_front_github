import Image from "next/image";
import {
  CategoryPill,
  PrimaryButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { HeroVideo } from "./HeroVideo";
import { pixelSnappedCenterStyle } from "./hero.utils";
import type { HeroPresentationProps } from "./hero.types";

export function HeroTablet({ data }: HeroPresentationProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F8F8] px-[40px] pb-16 pt-[70px]">
      <div
        className="relative mx-auto max-w-[1512px] text-center"
        style={pixelSnappedCenterStyle(1512)}
      >
        <div className="pointer-events-none absolute left-[10%] top-[-44px] h-[64px] w-[64px]">
          <Image
            src={data.decorations.heartSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full rotate-[15deg] object-contain"
          />
        </div>

        <div className="pointer-events-none absolute -right-[24px] top-[332px] h-[72px] w-[66px]">
          <Image
            src={data.decorations.bicepsSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full -rotate-[15deg] object-contain"
          />
        </div>

        <CategoryPill className="!h-[26px] !px-4 !text-[12px]">
          {data.badges.tablet}
        </CategoryPill>

        <h1 className="mx-auto mt-[24px] max-w-[900px] text-[clamp(60px,7.8vw,72px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222]">
          {data.title.firstLine}{" "}
          {data.title.connector}{" "}
          <br />
          {data.title.ending}
        </h1>

        <p className="mx-auto mt-[16px] max-w-[680px] text-[20px] font-normal leading-[1.42] text-[#222222]">
          {data.description}
        </p>

        <div className="mt-[19px]">
          <PrimaryButton
            href={data.primaryAction.href}
            className="!h-[48px] !min-w-[208px] !rounded-[10px] !px-4 !text-[13px]"
          >
            {data.primaryAction.label}
          </PrimaryButton>
        </div>

        <div
          className="relative mx-auto mt-[58px] max-w-[1344px]"
          style={pixelSnappedCenterStyle(1344)}
        >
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
            className="relative h-[489px] overflow-hidden bg-[#1D1B1A]"
            style={{
              clipPath: "url(#hero-tablet-media-clip)",
              borderRadius: 0,
            }}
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
              sizes="(max-width: 1344px) 100vw, 1344px"
              className="pointer-events-none object-cover object-left opacity-0 mix-blend-multiply"
            />
          </div>

          <div className="relative -mx-[12px] mt-0 h-auto w-[calc(100%+24px)] bg-[#F8F8F8] pt-[28px] text-left">
            <div>
              <h2 className="text-[56px] font-light leading-[1.12] text-[#222222]">
                {data.product.title}
              </h2>
              <p className="mt-[24px] text-[25px] font-light leading-[1.5] text-[#737373]">
                {data.product.description}
              </p>
              <div className="mt-[28px]">
                <TextArrowLink
                  href={data.product.actionHref}
                  className="!text-[18px]"
                >
                  {data.product.actionLabel}
                </TextArrowLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
