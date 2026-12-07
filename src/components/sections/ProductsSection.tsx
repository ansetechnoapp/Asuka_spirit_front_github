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

const revoCorp5PointerTransforms = [
  { viewBox: [400, 401], matrix: [0.992278, -0.124035, 0.0943146, 0.995542, 21.1, 42.1719] },
  { viewBox: [400, 400], matrix: [1, 0, 0.0943146, 0.995542, 14.7, 22.5] },
  { viewBox: [419, 400], matrix: [0.992278, 0.124035, 0.0943146, 0.995542, 49.1, 3.7998] },
  { viewBox: [400, 400], matrix: [0.992278, -0.124035, 0, 1, 36.4, 42.7002] },
  { viewBox: [400, 400], matrix: [1, 0, 0, 1, 30, 24] },
  { viewBox: [402, 400], matrix: [0.992278, 0.124035, 0, 1, 64.3999, 5.2998] },
  { viewBox: [400, 400], matrix: [0.992278, -0.124035, -0.0943146, 0.995542, 51.7, 61.2002] },
  { viewBox: [400, 400], matrix: [1, 0, -0.0943146, 0.995542, 45.3, 42.5] },
  { viewBox: [400, 400], matrix: [0.992278, 0.124035, -0.0943146, 0.995542, 79.7, 23.7998] },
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
                src="/images/gradients/Pêche.svg"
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
              <EnSavoirPlusButton href="#montres" />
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
            <div className="mt-[28px] flex flex-wrap items-center gap-x-1 gap-y-2 md:max-xl:mt-[20px] md:max-xl:gap-x-[20px] xl:mt-[38px]">
              <AddToCartButton productId="as-watch-3" className="min-w-[200px] md:max-xl:h-[48px] md:max-xl:min-w-[172px] md:max-xl:rounded-[10px] md:max-xl:px-4 md:max-xl:text-[13px]" />
              <TextArrowLink href="#montres" className="md:hidden xl:hidden md:max-xl:!inline-flex"><span className="md:hidden">Voir la montre</span><span className="hidden md:inline xl:hidden">Voir la montre</span></TextArrowLink>
            </div>
          </div>
        </article>

        {/* 2. SHAKA X4 */}
        <article id="lunettes" className="relative grid items-center gap-[6px] md:grid-cols-2 md:items-stretch md:gap-10 md:max-xl:grid-cols-1 md:max-xl:gap-[110px] xl:grid-cols-[560px_1fr] xl:gap-[64px]">
          <div className="relative order-2 flex flex-col items-start md:order-1 md:justify-center md:pt-[40px] md:max-xl:order-2 md:max-xl:justify-start md:max-xl:pt-0 xl:pt-[50px]">
            <div className="mb-6 hidden self-end md:absolute md:right-0 md:top-0 md:mb-0 md:block md:max-xl:!hidden">
              <EnSavoirPlusButton href="#lunettes" />
            </div>
            <CategoryPill className="!hidden md:!inline-flex md:max-xl:!hidden">Lunettes connectées</CategoryPill>
            <h2 className="mt-[22px] text-[clamp(40px,9.8vw,48px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222] md:leading-[1.16] md:max-xl:mt-0 md:max-xl:text-[70px] xl:mt-[28px] xl:text-[clamp(40px,6.75vw,96px)]">
              SHAKA{" "}
              <br className="hidden xl:block" />
              X4
            </h2>
            <p className="mt-[22px] text-[24px] font-light leading-[1.2] text-[#222222] md:text-[32px] md:max-xl:mt-[16px] md:max-xl:text-[22px] md:max-xl:text-[#777777] xl:mt-[34px] xl:text-[40px]">
              L’avenir se porte{" "}
              <br className="hidden xl:block" />
              sur le nez
            </p>
            <div className="mt-[28px] flex flex-wrap items-center gap-x-1 gap-y-2 md:max-xl:mt-[24px] md:max-xl:gap-x-[20px] xl:mt-[38px]">
              <AddToCartButton productId="shaka-x4" className="min-w-[200px] md:max-xl:h-[48px] md:max-xl:min-w-[172px] md:max-xl:rounded-[10px] md:max-xl:px-4 md:max-xl:text-[13px]" />
              <TextArrowLink href="#lunettes" className="md:hidden xl:hidden md:max-xl:!inline-flex"><span className="md:hidden">Voir les lunettes</span><span className="hidden md:inline xl:hidden">Voir les lunettes</span></TextArrowLink>
            </div>
          </div>

          <div className="relative order-1 mx-auto h-auto aspect-[0.89] w-full max-w-[520px] sm:h-auto md:order-2 md:aspect-auto md:h-[480px] lg:h-[580px] md:max-xl:h-[583px] md:max-xl:max-w-[688px] md:max-xl:order-1 xl:h-[730px] xl:max-w-[668px]">
            <svg aria-hidden="true" className="absolute h-0 w-0">
              <defs>
                <clipPath id="shaka-background-clip" clipPathUnits="objectBoundingBox">
                  <path d="M .045 0 H .255 Q .30 0 .30 .045 V .295 Q .30 .34 .35 .34 H .775 Q .82 .34 .82 .295 V .045 Q .82 0 .865 0 H .955 Q 1 0 1 .045 V .955 Q 1 1 .955 1 H .53 Q .485 1 .485 .955 V .525 Q .485 .48 .44 .48 H .045 Q 0 .48 0 .435 V .045 Q 0 0 .045 0 Z" />
                </clipPath>
              </defs>
            </svg>

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: "url(#shaka-background-clip)" }}
            >
              <Image
                src="/images/gradients/lilas-orange.png"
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
                src="/images/products/lunettes.png"
                alt="Lunettes connectées SHAKA X4"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 90vw, 1200px"
                className="object-contain object-right max-md:!origin-center max-md:!scale-[1.2] max-md:!rotate-0 max-md:!translate-x-[18%] max-md:!translate-y-[-4%] max-md:!object-center min-[900px]:origin-[40%_53%] min-[900px]:scale-[1.08] min-[900px]:rotate-[12deg] min-[900px]:translate-x-[2%] min-[900px]:translate-y-0 md:max-xl:!origin-[40%_53%] md:max-xl:!scale-[1.32] md:max-xl:!rotate-[12deg] md:max-xl:!translate-x-[6%] md:max-xl:!translate-y-[4%] xl:scale-[1.16] xl:translate-x-[4%]"
              />
            </div>
          </div>
        </article>

        {/* 3. REVO CORP 5 */}
        <article id="moniteurs" className="relative pb-4 min-[900px]:-ml-[11px] min-[900px]:-mr-[26px] min-[900px]:pb-[8.65%] md:max-xl:!m-0 md:max-xl:!pb-0 xl:mx-0 xl:translate-x-[7px] xl:pb-[115px]">
          <div className="relative rounded-[24px] bg-[#F8F8F8] min-[900px]:aspect-[1.81] min-[900px]:h-auto min-[900px]:rounded-[16px] md:max-xl:!aspect-auto md:max-xl:!h-auto md:max-xl:!rounded-[24px] xl:aspect-auto xl:h-[730px] xl:rounded-[24px]">
            <svg aria-hidden="true" className="absolute h-0 w-0">
              <defs>
                <clipPath id="revo-tablet-background-clip" clipPathUnits="objectBoundingBox">
                  <path d="M .045 0 H .80 Q .84 0 .84 .05 V .07 Q .84 .11 .89 .11 H .955 Q 1 .11 1 .155 V .94 Q 1 1 .955 1 H .64 Q .60 1 .60 .95 V .36 Q .60 .29 .55 .29 H .11 Q .09 .29 .09 .34 V .94 Q .09 1 .045 1 H .04 Q 0 1 0 .96 V .07 Q 0 0 .045 0 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="absolute inset-0 overflow-hidden rounded-[24px] min-[900px]:rounded-[16px] md:max-xl:!bottom-auto md:max-xl:!h-auto md:max-xl:!aspect-[1.81] md:max-xl:[clip-path:url(#revo-tablet-background-clip)] xl:rounded-[24px]">
              <Image
                src="/images/gradients/ciel.png"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 1324px) 100vw, 1324px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-white/30" />
              <div className="asuka-grain absolute inset-0" />
            </div>

            {/* Top-right concave cutout for En savoir plus from 900px */}
            <div className="relative z-20 hidden justify-end p-5 pb-0 md:p-8 md:pb-0 min-[900px]:absolute min-[900px]:right-0 min-[900px]:top-0 min-[900px]:block min-[900px]:h-[11.23%] min-[900px]:w-[15.63%] min-[900px]:rounded-bl-[24px] min-[900px]:bg-[#F8F8F8] min-[900px]:p-0 md:max-xl:!hidden xl:absolute xl:right-0 xl:top-0 xl:block xl:h-[82px] xl:w-[207px] xl:rounded-bl-[24px] xl:bg-[#F8F8F8] xl:p-0">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[24px] top-0 hidden h-[24px] w-[24px] min-[900px]:block xl:block"
                style={{
                  background: "radial-gradient(circle at 0 100%, transparent 24px, #F8F8F8 24.5px)",
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[24px] right-0 hidden h-[24px] w-[24px] min-[900px]:block xl:block"
                style={{
                  background: "radial-gradient(circle at 0 100%, transparent 24px, #F8F8F8 24.5px)",
                }}
              />
              <div className="min-[900px]:absolute min-[900px]:bottom-[24.5%] min-[900px]:right-[6.76%] xl:absolute xl:bottom-[20px] xl:right-[14px]">
                <EnSavoirPlusButton
                  href="#moniteurs"
                  className="bg-white/75 backdrop-blur-sm md:h-[52px] md:w-[108px] md:rounded-[10px] md:px-[10px] md:text-[10px] md:[&>svg]:h-[14px] md:[&>svg]:w-[14px] xl:bg-transparent xl:backdrop-blur-none xl:h-[80px] xl:w-[167px] xl:rounded-[16px] xl:px-5 xl:text-[15px] xl:[&>svg]:h-[22px] xl:[&>svg]:w-[22px]"
                />
              </div>
            </div>

            <div className="relative z-10 grid items-end gap-8 p-5 pt-5 md:grid-cols-[1.08fr_0.92fr] md:p-8 lg:p-10 min-[900px]:block min-[900px]:h-full min-[900px]:p-0 md:max-xl:!flex md:max-xl:!h-auto md:max-xl:!flex-col md:max-xl:!gap-0 md:max-xl:!p-0 xl:block xl:h-full xl:p-0">
              {/* Inner white card */}
              <div className="order-2 rounded-[24px] bg-white p-7 sm:p-9 md:order-none min-[900px]:absolute min-[900px]:bottom-0 min-[900px]:left-[9.2%] min-[900px]:h-[71.8%] min-[900px]:w-[50.2%] min-[900px]:rounded-b-none min-[900px]:rounded-t-[16px] min-[900px]:!px-[4.3%] min-[900px]:!pt-[3.55%] min-[900px]:pb-[2.4%] md:max-xl:!relative md:max-xl:!order-2 md:max-xl:!bottom-auto md:max-xl:!left-auto md:max-xl:!mt-[104px] md:max-xl:!h-auto md:max-xl:!w-full md:max-xl:!rounded-none md:max-xl:!bg-[#F8F8F8] md:max-xl:!px-[14px] md:max-xl:!pt-[8px] md:max-xl:!pb-0 xl:absolute xl:bottom-0 xl:left-[122px] xl:h-[525px] xl:w-[665px] xl:rounded-b-none xl:rounded-t-[24px] xl:!px-[57px] xl:!pt-[54px]">
                <CategoryPill className="!hidden md:!inline-flex md:max-xl:!hidden md:h-[21px] md:px-[12px] md:text-[10px] min-[900px]:h-[21px] min-[900px]:px-[12px] min-[900px]:text-[10px] xl:h-[32px] xl:px-5 xl:text-[15px]">Desktop</CategoryPill>
                <h2 className="mt-[22px] text-[clamp(36px,9.8vw,48px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222] min-[900px]:mt-[25px] min-[900px]:text-[clamp(61px,6.67vw,96px)] min-[900px]:leading-[1.17] md:max-xl:!mt-0 md:max-xl:!text-[70px] md:max-xl:!leading-[1.08] xl:mt-[40px] xl:text-[clamp(85px,6.67vw,96px)] xl:leading-[1.17]">
                  REVO
                  <br className="hidden max-[430px]:block xl:block" />
                  {" "}CORP 5
                </h2>
                <p className="mt-[22px] text-[24px] font-light leading-[1.2] text-[#222222] md:mt-[20px] md:text-[21px] min-[900px]:!mt-[22px] min-[900px]:!text-[32px] md:max-xl:!mt-[23px] md:max-xl:!text-[21.5px] xl:!mt-[30px] xl:!text-[48px]">
                  L’ordinateur de
                  <br className="hidden xl:block" />
                  {" "}bureau réinventé
                </p>
                <div className="mt-[28px] flex flex-wrap items-center gap-x-2 gap-y-2 md:mt-[21px] min-[900px]:!mt-[15px] md:max-xl:!mt-[20px] md:max-xl:!gap-x-5 xl:!mt-[27px]">
                  <AddToCartButton
                    productId="revo-corp-5"
                    className="min-w-[200px] md:min-w-[130px] md:h-[42px] md:rounded-[9px] md:px-[14px] md:text-[10px] md:max-xl:!h-[52px] md:max-xl:!min-w-[183px] md:max-xl:!rounded-[12px] md:max-xl:!px-4 md:max-xl:!text-[16px] xl:min-w-[200px] xl:h-[64px] xl:rounded-[14px] xl:px-6 xl:text-[16px]"
                  />
                  <TextArrowLink href="#moniteurs" className="xl:hidden md:max-xl:!text-[15px]"><span className="md:hidden">Voir l’ordinateur</span><span className="hidden md:inline xl:hidden">Voir l’ordinateur</span></TextArrowLink>
                </div>
              </div>

              {/* Monitor overlaps the gradient card and extends below from 900px */}
              <div className="relative order-1 mx-auto h-[320px] w-full max-w-[440px] sm:h-[400px] md:order-none md:h-[400px] lg:h-[460px] min-[900px]:absolute min-[900px]:-bottom-[6.3%] min-[900px]:right-0 min-[900px]:z-20 min-[900px]:w-[38%] min-[900px]:max-w-none md:max-xl:!relative md:max-xl:!order-1 md:max-xl:!bottom-auto md:max-xl:!right-auto md:max-xl:!z-10 md:max-xl:!h-auto md:max-xl:!min-h-0 md:max-xl:!aspect-[1.81] md:max-xl:!-translate-x-[3.5%] md:max-xl:!w-full md:max-xl:!max-w-none xl:absolute xl:-bottom-[46px] xl:right-[4px] xl:z-20 xl:!h-[545px] xl:w-[560px] xl:max-w-none">
                <Product3DViewer
                  src="/images/products/revo-corp-5-angles/base.webp"
                  pointerTransforms={revoCorp5PointerTransforms}
                  allowImageOverflow
                  scrollZoom
                  alt="Ordinateur de bureau tout-en-un REVO CORP 5"
                  sizes="(max-width: 899px) 80vw, (max-width: 1279px) 44vw, 625px"
                  className="object-contain object-bottom scale-100 origin-center md:max-xl:scale-[1.11] md:max-xl:translate-y-[44px] xl:origin-top xl:scale-[1.27] drop-shadow-[0_28px_36px_rgba(0,0,0,0.16)]"
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
