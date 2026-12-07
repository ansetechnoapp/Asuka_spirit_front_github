import Image from "next/image";
import {
  CategoryPill,
  PrimaryButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { HeroVideo } from "./HeroVideo";
import { pixelSnappedCenterStyle } from "./hero.utils";
import type { HeroPresentationProps } from "./hero.types";

export function HeroMobile({ data }: HeroPresentationProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F8F8] px-5 pb-14 pt-[48px]">
      <div
        className="relative mx-auto max-w-[1512px] text-center"
        style={pixelSnappedCenterStyle(1512)}
      >
        <div className="pointer-events-none absolute left-[3%] top-[84px] h-[56px] w-[56px] max-[450px]:left-0 max-[450px]:top-[-32px] max-[450px]:h-9 max-[450px]:w-9">
          <Image
            src={data.decorations.heartSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full rotate-[15deg] object-contain"
          />
        </div>

        <div className="pointer-events-none absolute right-[3%] top-[302px] h-[54px] w-[50px] max-[410px]:-right-[16px] max-[410px]:h-[32px] max-[410px]:w-[30px]">
          <Image
            src={data.decorations.bicepsSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full -rotate-[15deg] object-contain"
          />
        </div>

        <CategoryPill>{data.badges.mobile}</CategoryPill>

        <h1 className="mx-auto mt-[28px] max-w-[900px] text-[clamp(38px,6.35vw,96px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222]">
          {data.title.firstLine}
          <br />
          {" "}
          {data.title.connector}{" "}
          {data.title.ending}
        </h1>

        <p className="mx-auto mt-[28px] max-w-[680px] text-[15px] font-normal leading-[1.42] text-[#222222] sm:text-[17px]">
          {data.description}
        </p>

        <div className="mt-[28px]">
          <PrimaryButton
            href={data.primaryAction.href}
            className="min-w-[220px] sm:min-w-[241px]"
          >
            {data.primaryAction.label}
          </PrimaryButton>
        </div>

        <div
          className="relative mx-auto mt-[44px] max-w-[1344px]"
          style={pixelSnappedCenterStyle(1344)}
        >
          <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
            <defs>
              <clipPath
                id="hero-mobile-media-clip"
                clipPathUnits="objectBoundingBox"
              >
                <path d="M .045 0 C .02 0 0 .0224 0 .05 V .95 C 0 .9776 .02 1 .045 1 H .68 C .71 1 .735 .9776 .735 .95 V .82 C .735 .792 .758 .77 .785 .77 H .955 C .98 .77 1 .7476 1 .72 V .05 C 1 .0224 .98 0 .955 0 Z" />
              </clipPath>
            </defs>
          </svg>
          <div
            className="relative h-[260px] overflow-hidden rounded-[24px] bg-[#1D1B1A] sm:h-[380px]"
            style={{
              clipPath: "url(#hero-mobile-media-clip)",
              borderRadius: 0,
            }}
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
              sizes="(max-width: 1344px) 100vw, 1344px"
              className="pointer-events-none object-cover object-left opacity-0 mix-blend-multiply"
            />
          </div>

          <div className="relative mt-5 rounded-[24px] bg-white p-6 text-left">
            <div>
              <h2 className="text-[32px] font-light leading-[1.06] text-[#222222]">
                {data.product.title}
              </h2>
              <p className="mt-3 text-[16px] font-normal leading-[1.35] text-[#222222]">
                {data.product.description}
              </p>
              <div className="mt-5">
                <TextArrowLink href={data.product.actionHref}>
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
