import Image from "next/image";
import {
  AddToCartButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { SHAKA_X4_DATA } from "./shaka-x4.data";
import { ShakaX4Desktop } from "./ShakaX4Desktop";
import { ShakaX4Mobile } from "./ShakaX4Mobile";
import { ShakaX4Tablet } from "./ShakaX4Tablet";

export function ShakaX4Section() {
  return (
    <article
      id="lunettes"
      className="relative flex flex-col gap-[18px] py-[48px] xl:grid xl:grid-cols-[560px_1fr] xl:items-start xl:gap-[64px] xl:py-0"
    >
      <div className="relative order-2 flex flex-col items-start gap-[18px] xl:order-1 xl:h-[730px] xl:justify-start xl:gap-0 xl:pt-[117px]">
        <div className="md:hidden">
          <ShakaX4Mobile />
        </div>
        <div className="hidden md:block xl:hidden">
          <ShakaX4Tablet />
        </div>
        <div className="hidden xl:block">
          <ShakaX4Desktop />
        </div>

        <div className="flex flex-wrap items-center gap-x-[20px] gap-y-2 xl:mt-[38px]">
          <AddToCartButton
            productId={SHAKA_X4_DATA.productId}
            className="max-xl:!h-[48px] max-xl:!min-w-[171px] max-xl:!rounded-[12px] max-xl:!bg-[#222222]/80 max-xl:!px-[16px] max-xl:!text-[16px] max-xl:!font-semibold max-xl:!leading-[24px] max-xl:!tracking-[-0.02em] max-xl:hover:!bg-[#222222] xl:min-w-[200px]"
          />
          <TextArrowLink
            href={SHAKA_X4_DATA.actionHref}
            className="!min-h-0 !text-[14px] !font-semibold !leading-[1.5] [&>svg]:h-[16px] [&>svg]:w-[16px] xl:hidden"
          >
            {SHAKA_X4_DATA.actionLabel}
          </TextArrowLink>
        </div>
      </div>

      {/* Visuel SHAKA X4 — Mobile (342x384.2) / Tablette (688x772.9) / Desktop (697x783 Frame 1597886715) */}
      <div className="relative order-1 aspect-[697/783] w-full overflow-hidden rounded-[18px] md:rounded-[36px] xl:order-2 xl:-mt-[10px] xl:ml-auto xl:max-w-[697px]">
        {/* Forme Subtract exacte Figma (w 95.7%, h 93.23%, right 0, top 1.28%) */}
        <div className="pointer-events-none absolute right-0 top-[1.28%] h-[93.23%] w-[95.7%] xl:hidden">
          <Image
            src="/assets/figma/subtract-t-accueil-66-10830.png"
            alt=""
            fill
            sizes="(max-width: 767px) 92vw, 740px"
            className="object-fill"
          />
        </div>

        {/* Forme Subtract Desktop (>= 1280px) */}
        <svg aria-hidden="true" className="hidden h-0 w-0 xl:absolute xl:block">
          <defs>
            <clipPath
              id="shaka-background-clip"
              clipPathUnits="objectBoundingBox"
            >
              <path d="M .045 0 H .255 Q .30 0 .30 .045 V .295 Q .30 .34 .35 .34 H .775 Q .82 .34 .82 .295 V .045 Q .82 0 .865 0 H .955 Q 1 0 1 .045 V .955 Q 1 1 .955 1 H .53 Q .485 1 .485 .955 V .525 Q .485 .48 .44 .48 H .045 Q 0 .48 0 .435 V .045 Q 0 0 .045 0 Z" />
            </clipPath>
          </defs>
        </svg>

        <div
          className="pointer-events-none absolute right-0 top-[1.28%] hidden h-[93.23%] w-[95.7%] overflow-hidden xl:block"
          style={{ clipPath: "url(#shaka-background-clip)" }}
        >
          <Image
            src={SHAKA_X4_DATA.backgroundSrc}
            alt=""
            fill
            loading="eager"
            sizes="668px"
            className="scale-x-[-1] object-cover"
          />
        </div>

        {/* Lunettes SHAKA X4 — geometrie exacte Figma Mobile, Tablette et Desktop */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[18px] md:rounded-[36px]">
          <div className="relative left-[17.43%] top-[-11.45%] h-[102.55%] w-[124.68%] origin-top-left rotate-[12.18deg] overflow-hidden">
            <div className="relative left-0 top-[-6.23%] h-[108.22%] w-full">
              <Image
                src={SHAKA_X4_DATA.imageSrc}
                alt={SHAKA_X4_DATA.imageAlt}
                fill
                loading="eager"
                sizes="(max-width: 767px) 115vw, (max-width: 1279px) 900px, 870px"
                className="object-fill"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
