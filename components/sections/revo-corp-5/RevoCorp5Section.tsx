import Image from "next/image";
import { Product3DViewer } from "@/components/ui/Product3DViewer";
import { RevoCorp5Desktop } from "./RevoCorp5Desktop";
import { RevoCorp5Mobile } from "./RevoCorp5Mobile";
import { RevoCorp5Tablet } from "./RevoCorp5Tablet";
import {
  REVO_CORP_5_DATA,
  REVO_CORP_5_POINTER_TRANSFORMS,
} from "./revo-corp-5.data";

export function RevoCorp5Section() {
  return (
    <article
      id="moniteurs"
      className="relative pb-4 xl:translate-x-[7px] xl:pb-[115px]"
    >
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <clipPath
            id="revo-corp-5-responsive-background"
            clipPathUnits="objectBoundingBox"
          >
            <path d="M .045 0 H .80 Q .84 0 .84 .05 V .07 Q .84 .11 .89 .11 H .955 Q 1 .11 1 .155 V .94 Q 1 1 .955 1 H .64 Q .60 1 .60 .95 V .36 Q .60 .29 .55 .29 H .11 Q .09 .29 .09 .34 V .94 Q .09 1 .045 1 H .04 Q 0 1 0 .96 V .07 Q 0 0 .045 0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative aspect-[1.81] w-full overflow-hidden rounded-[24px] [clip-path:url(#revo-corp-5-responsive-background)] xl:absolute xl:inset-x-0 xl:top-0 xl:h-[730px] xl:aspect-auto xl:rounded-[24px] xl:[clip-path:none]">
        <Image
          src="/images/gradients/ciel.png"
          alt=""
          fill
          loading="lazy"
          sizes="(max-width: 767px) 90vw, (max-width: 1279px) 100vw, 1324px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-white/30" />
        <div className="asuka-grain absolute inset-0" />
      </div>

      <div className="md:hidden">
        <RevoCorp5Mobile />
      </div>
      <div className="hidden md:block xl:hidden">
        <RevoCorp5Tablet />
      </div>
      <div className="hidden xl:block">
        <RevoCorp5Desktop />
      </div>

      <div className="absolute left-0 top-0 z-20 aspect-[1.81] w-full max-md:left-[32%] max-md:right-0 max-md:top-[10%] max-md:w-[68%] max-md:aspect-[1.65] md:max-xl:-translate-x-[3.5%] xl:left-auto xl:right-[4px] xl:top-[231px] xl:h-[545px] xl:w-[560px] xl:aspect-auto">
        <Product3DViewer
          src={REVO_CORP_5_DATA.imageSrc}
          pointerTransforms={REVO_CORP_5_POINTER_TRANSFORMS}
          allowImageOverflow
          scrollZoom
          alt={REVO_CORP_5_DATA.imageAlt}
          sizes="(max-width: 899px) 80vw, (max-width: 1279px) 44vw, 625px"
          className="origin-center object-contain object-bottom scale-100 drop-shadow-[0_28px_36px_rgba(0,0,0,0.16)] max-md:scale-[1.12] md:max-xl:scale-[1.11] md:max-xl:translate-y-[44px] xl:origin-top xl:scale-[1.27]"
        />
      </div>
    </article>
  );
}
