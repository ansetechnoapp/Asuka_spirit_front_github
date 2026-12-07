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
      className="relative grid grid-cols-1 items-center gap-[6px] md:items-stretch md:max-xl:gap-[110px] xl:grid-cols-[560px_1fr] xl:gap-[64px]"
    >
      <div className="relative order-2 flex flex-col items-start xl:order-1 xl:justify-center xl:pt-[50px]">
        <div className="max-md:ml-1 md:hidden">
          <ShakaX4Mobile />
        </div>
        <div className="hidden md:block xl:hidden">
          <ShakaX4Tablet />
        </div>
        <div className="hidden xl:block">
          <ShakaX4Desktop />
        </div>

        <div className="mt-[28px] flex flex-wrap items-center gap-x-1 gap-y-2 max-md:ml-1 max-md:gap-x-2 md:max-xl:mt-[24px] md:max-xl:gap-x-5 xl:mt-[38px]">
          <AddToCartButton
            productId={SHAKA_X4_DATA.productId}
            className="min-w-[200px] max-md:!h-[48px] max-md:!min-w-[172px] max-md:!rounded-[12px] max-md:!px-4 max-md:!text-[14px] md:max-xl:h-[48px] md:max-xl:min-w-[172px] md:max-xl:rounded-[10px] md:max-xl:px-4 md:max-xl:text-[13px] xl:min-w-[200px]"
          />
          <TextArrowLink
            href={SHAKA_X4_DATA.actionHref}
            className="max-md:!text-[14px] md:max-xl:!text-[15px] xl:hidden"
          >
            {SHAKA_X4_DATA.actionLabel}
          </TextArrowLink>
        </div>
      </div>

      <div className="relative order-1 mx-auto h-auto aspect-[0.89] w-full max-w-[520px] max-md:ml-[18px] max-md:mr-0 max-md:w-[calc(100%-18px)] md:max-xl:h-[583px] md:max-xl:max-w-[688px] xl:order-2 xl:aspect-auto xl:h-[730px] xl:max-w-[668px]">
        <svg aria-hidden="true" className="absolute h-0 w-0">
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
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: "url(#shaka-background-clip)" }}
        >
          <Image
            src={SHAKA_X4_DATA.backgroundSrc}
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 1024px) 90vw, 668px"
            className="scale-x-[-1] object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ backgroundColor: "rgb(255 255 255 / 20%)" }}
          />
          <div className="asuka-grain absolute inset-0" />
        </div>

        <div className="relative z-10 h-full w-full [clip-path:inset(0_0_0_-2%)] md:max-xl:[clip-path:inset(0_0_-15%_-2%)]">
          <Image
            src={SHAKA_X4_DATA.imageSrc}
            alt={SHAKA_X4_DATA.imageAlt}
            fill
            loading="eager"
            sizes="(max-width: 1024px) 90vw, 1200px"
            className="object-contain object-right max-md:origin-center max-md:scale-x-[1.44] max-md:scale-y-[1.08] max-md:rotate-[4deg] max-md:translate-x-[15%] max-md:translate-y-[-2%] max-md:object-center md:max-xl:origin-[40%_53%] md:max-xl:scale-[1.32] md:max-xl:rotate-[12deg] md:max-xl:translate-x-[6%] md:max-xl:translate-y-[4%] xl:origin-[40%_53%] xl:scale-[1.16] xl:rotate-[12deg] xl:translate-x-[4%] xl:translate-y-0"
          />
        </div>
      </div>
    </article>
  );
}
