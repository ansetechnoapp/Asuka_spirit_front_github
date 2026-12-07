import Image from "next/image";
import {
  AddToCartButton,
  CategoryPill,
  EnSavoirPlusButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import {
  Product3DViewer,
  type ProductPointerFrames,
} from "@/components/ui/Product3DViewer";
import { RevoCorp5Section } from "./revo-corp-5/RevoCorp5Section";
import { ShakaX4Section } from "./shaka-x4/ShakaX4Section";

const asWatch3PointerTransforms = [
  { viewBox: [400, 401], matrix: [0.992278, -0.124035, 0.0943146, 0.995542, 21.1, 42.1719] },
  { viewBox: [400, 400], matrix: [1, 0, 0.0943146, 0.995542, 14.7, 22.5] },
  { viewBox: [419, 400], matrix: [0.992278, 0.124035, 0.0943146, 0.995542, 49.1, 3.7998] },
  { viewBox: [400, 400], matrix: [0.992278, -0.124035, 0, 1, 36.4, 42.7002] },
  { viewBox: [400, 400], matrix: [1, 0, 0, 1, 30, 24] },
  { viewBox: [402, 400], matrix: [0.992278, 0.124035, 0, 1, 64.3999, 5.2998] },
  { viewBox: [400, 400], matrix: [0.992278, -0.124035, -0.0943146, 0.995542, 51.7, 61.2002] },
  { viewBox: [400, 400], matrix: [1, 0, -0.0943146, 0.995542, 45.3, 42.5] },
  { viewBox: [400, 405], matrix: [0.992278, 0.124035, -0.0943146, 0.995542, 79.7, 23.7998] },
] as const satisfies ProductPointerFrames;

export function ProductsSection() {
  return (
    <section id="produits" className="overflow-x-clip bg-[#F8F8F8] px-5 pb-[80px] pt-[50px] md:pb-[100px] md:pt-[70px] md:max-xl:px-[40px] md:max-xl:pt-[32px] md:max-xl:pb-[48px] xl:px-0">
      <div className="mx-auto max-w-[1324px] space-y-[120px] md:space-y-[130px] md:px-3 md:max-xl:space-y-[64px] md:max-xl:px-0 xl:space-y-[185px] xl:px-0">
        {/* 1. AS WATCH 3 */}
        <article id="montres" className="grid items-center gap-10 md:grid-cols-2 md:gap-10 md:max-xl:grid-cols-1 md:max-xl:gap-[24px] xl:grid-cols-[668px_1fr] xl:gap-[72px]">
          <div className="relative order-1 mx-auto h-[min(440px,calc(100vw-40px))] w-full max-w-[520px] sm:h-[460px] md:order-1 md:h-[460px] lg:h-[560px] md:max-xl:h-[615px] md:max-xl:max-w-[688px] xl:h-[730px] xl:max-w-[668px]">
            <svg aria-hidden="true" className="absolute h-0 w-0">
              <defs>
                <clipPath id="as-watch-background-clip" clipPathUnits="objectBoundingBox">
                  <path d="M .084 .031 H .460 Q .512 .031 .512 .078 V .550 Q .512 .592 .564 .592 H .912 Q .964 .592 .964 .639 V .910 Q .964 .958 .912 .958 H .512 Q .460 .958 .460 .910 V .744 Q .460 .697 .408 .697 H .084 Q .032 .697 .032 .650 V .078 Q .032 .031 .084 .031 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="absolute inset-0" style={{ clipPath: "url(#as-watch-background-clip)" }}>
              <Image
                src="/assets/figma/img-mega-menu-montres-subtract-25cc37ef.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 90vw, 668px"
                className="object-cover"
              />
              <div className="asuka-grain absolute inset-0" />
            </div>

            <div className="relative z-10 flex h-full w-full items-center justify-center p-4 sm:p-6">
              <Product3DViewer
                src="/images/products/as-watch-3/base.webp"
                pointerTransforms={asWatch3PointerTransforms}
                allowImageOverflow
                scrollZoom
                alt="Montre connectée AS WATCH 3"
                sizes="(max-width: 1024px) 80vw, 580px"
                className="object-contain md:max-xl:scale-[1.15] md:max-xl:translate-y-[70px]"
              />
            </div>
          </div>

          <div className="order-2 flex flex-col items-start md:order-2 md:h-full md:justify-start md:max-xl:h-auto">
            <div className="mb-6 hidden self-end md:mb-[56px] md:block lg:mb-[84px] md:max-xl:!hidden xl:mb-[28px]">
              <EnSavoirPlusButton href="/boutique/as-watch-3" />
            </div>
            <CategoryPill className="!hidden md:!inline-flex md:max-xl:!hidden">Montres connectées</CategoryPill>
            <h2 className="mt-[22px] text-[clamp(40px,9.8vw,48px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222] md:max-xl:mt-0 md:max-xl:text-[60px] xl:mt-[28px] xl:text-[clamp(40px,6.35vw,96px)] xl:leading-[1.17]">
              AS{" "}
              <br className="hidden xl:block" />
              WATCH 3
            </h2>
            <p className="mt-[22px] text-[22px] font-light leading-[1.2] text-[#222222] md:text-[26px] md:max-xl:mt-[16px] md:max-xl:text-[22px] xl:mt-[48px] xl:text-[44px]">
              Pour ceux qui{" "}
              <br className="hidden xl:block" />
              créent le futur.
            </p>
            <div className="mt-[28px] flex flex-wrap items-center gap-x-5 gap-y-2 md:max-xl:mt-[20px] md:max-xl:gap-x-[20px] xl:mt-[38px]">
              <AddToCartButton
                productId="as-watch-3"
                className="min-w-[200px] max-md:!h-[48px] max-md:!min-w-[172px] max-md:!rounded-[12px] max-md:!px-4 max-md:!text-[14px] md:max-xl:h-[48px] md:max-xl:min-w-[172px] md:max-xl:rounded-[10px] md:max-xl:px-4 md:max-xl:text-[13px]"
              />
              <TextArrowLink href="/boutique/as-watch-3" className="max-md:!text-[14px] xl:hidden">
                Voir la montre
              </TextArrowLink>
            </div>
          </div>
        </article>

        <ShakaX4Section />

        <RevoCorp5Section />
      </div>
    </section>
  );
}
