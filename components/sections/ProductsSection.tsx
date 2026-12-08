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
    <section
      id="produits"
      className="overflow-x-clip bg-[#F8F8F8] px-[24px] py-0 md:px-[40px] xl:px-0 xl:pb-[80px] xl:pt-[70px]"
    >
      <div className="mx-auto w-full max-w-[520px] md:max-w-[740px] xl:max-w-[1324px] xl:space-y-[185px]">
        {/* 1. AS WATCH 3 — Mobile (66:11037) / Tablette (66:10812) / Desktop */}
        <article
          id="montres"
          className="flex flex-col gap-[18px] py-[48px] xl:grid xl:grid-cols-[668px_1fr] xl:items-center xl:gap-[72px] xl:py-0"
        >
          {/* Visuel AS Watch 3 (Mobile 342x397 r:20 / Tablette 688x799 r:28 / Desktop 668x730) */}
          <div className="relative order-1 aspect-[342/397.06] w-full overflow-hidden rounded-[20px] md:rounded-[28px] xl:aspect-auto xl:h-[730px] xl:max-w-[668px] xl:overflow-visible xl:rounded-none">
            {/* Forme Subtract exacte Figma (Mobile & Tablette) */}
            <div className="pointer-events-none absolute left-[1.48%] top-0 h-[92.88%] w-[98.52%] xl:hidden">
              <Image
                src="/assets/figma/subtract-t-accueil-66-10814.png"
                alt=""
                fill
                sizes="(max-width: 767px) 92vw, 740px"
                className="object-fill"
              />
            </div>

            {/* Forme Subtract Desktop (>= 1280px, inchange) */}
            <svg aria-hidden="true" className="hidden h-0 w-0 xl:absolute xl:block">
              <defs>
                <clipPath id="as-watch-background-clip" clipPathUnits="objectBoundingBox">
                  <path d="M .084 .031 H .460 Q .512 .031 .512 .078 V .550 Q .512 .592 .564 .592 H .912 Q .964 .592 .964 .639 V .910 Q .964 .958 .912 .958 H .512 Q .460 .958 .460 .910 V .744 Q .460 .697 .408 .697 H .084 Q .032 .697 .032 .650 V .078 Q .032 .031 .084 .031 Z" />
                </clipPath>
              </defs>
            </svg>
            <div
              className="absolute inset-0 hidden xl:block"
              style={{ clipPath: "url(#as-watch-background-clip)" }}
            >
              <Image
                src="/assets/figma/img-degrades-signature-peche-5991ff8b.png"
                alt=""
                fill
                sizes="668px"
                className="object-cover"
              />
            </div>

            {/* Produit 3D AS WATCH 3 (Figma: y=3.56%, h=96.44% sur Mobile & Tablette) */}
            <div className="absolute inset-x-0 top-[3.56%] z-10 flex h-[96.44%] items-center justify-center xl:relative xl:top-0 xl:h-full xl:w-full xl:p-6">
              <Product3DViewer
                src="/images/products/as-watch-3/base.webp"
                pointerTransforms={asWatch3PointerTransforms}
                allowImageOverflow
                scrollZoom
                alt="Montre connectée AS WATCH 3"
                sizes="(max-width: 767px) 92vw, (max-width: 1279px) 740px, 580px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="order-2 flex flex-col items-start gap-[18px] xl:h-full xl:justify-start xl:gap-0">
            <div className="hidden self-end xl:mb-[28px] xl:block">
              <EnSavoirPlusButton href="/boutique/as-watch-3" />
            </div>
            <CategoryPill className="!hidden xl:!inline-flex">
              Montres connectées
            </CategoryPill>
            <h2 className="text-[40px] font-light leading-[1.05] tracking-normal text-[#222222] md:text-[64px] xl:mt-[28px] xl:text-[clamp(40px,6.35vw,96px)] xl:leading-[1.03] xl:tracking-[-0.01em]">
              <span className="xl:hidden">AS Watch 3</span>
              <span className="hidden xl:inline">
                AS
                <br />
                WATCH 3
              </span>
            </h2>
            <p className="text-[20px] font-light leading-[1.5] text-[#222222]/70 xl:mt-[32px] xl:text-[48px] xl:font-normal xl:leading-[1.2] xl:text-[#222222]">
              Pour ceux qui{" "}
              <br className="hidden xl:block" />
              créent le futur.
            </p>
            <div className="flex flex-wrap items-center gap-x-[20px] gap-y-2 xl:mt-[38px]">
              <AddToCartButton
                productId="as-watch-3"
                className="max-xl:!h-[48px] max-xl:!min-w-[171px] max-xl:!rounded-[12px] max-xl:!bg-[#222222]/80 max-xl:!px-[16px] max-xl:!text-[16px] max-xl:!font-semibold max-xl:!leading-[24px] max-xl:!tracking-[-0.02em] max-xl:hover:!bg-[#222222] xl:min-w-[200px]"
              />
              <TextArrowLink
                href="/boutique/as-watch-3"
                className="!min-h-0 !text-[14px] !font-semibold !leading-[1.5] [&>svg]:h-[16px] [&>svg]:w-[16px] xl:hidden"
              >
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
