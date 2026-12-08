import Image from "next/image";
import Link from "next/link";
import {
  AddToCartButton,
  CategoryPill,
  PrimaryButton,
} from "@/components/ui/AsukaUI";
import { HeroVideo } from "./HeroVideo";
import { pixelSnappedCenterStyle } from "./hero.utils";
import type { HeroPresentationProps } from "./hero.types";

export function HeroDesktop({ data }: HeroPresentationProps) {
  return (
    <section className="relative overflow-hidden bg-[#F8F8F8] px-0 pb-16 pt-[70px]">
      <div
        className="relative mx-auto max-w-[1512px] text-center"
        style={pixelSnappedCenterStyle(1512)}
      >
        <div className="pointer-events-none absolute left-[16.6%] top-[102px] h-[92px] w-[92px]">
          <Image
            src={data.decorations.heartSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full rotate-[15deg] object-contain"
          />
        </div>

        <div className="pointer-events-none absolute right-[16.3%] top-[207px] h-[91px] w-[82px]">
          <Image
            src={data.decorations.bicepsSrc}
            alt=""
            width={512}
            height={512}
            unoptimized
            className="h-full w-full -rotate-[15deg] object-contain"
          />
        </div>

        <CategoryPill>
          <span>
            {data.badges.desktopPrefix}
            <span className="text-[#F78030]">{data.badges.desktopYear}</span>
            {data.badges.desktopSuffix}
          </span>
        </CategoryPill>

        <h1 className="mx-auto mt-[42px] max-w-[900px] text-[clamp(38px,6.35vw,96px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222]">
          {data.title.firstLine}
          <br />
          {" "}
          {data.title.connector}{" "}
          {data.title.ending}
        </h1>

        <p className="mx-auto mt-[46px] max-w-[708px] text-[20px] font-normal leading-[1.42] text-[#222222]">
          {data.description}
        </p>

        <div className="mt-[36px]">
          <PrimaryButton
            href={data.primaryAction.href}
            className="min-w-[241px]"
          >
            {data.primaryAction.label}
          </PrimaryButton>
        </div>

        <div
          className="relative mx-auto mt-[68px] max-w-[1344px]"
          style={pixelSnappedCenterStyle(1344)}
        >
          <div className="relative h-[730px] overflow-hidden rounded-[36px] bg-[#1D1B1A]">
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

          <div className="absolute -bottom-px -right-px h-[393px] w-[328px] rounded-none rounded-tl-[36px] bg-[#F8F8F8] p-0 pl-[56px] pr-[20px] pt-[58px] text-left">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[36px] right-0 h-[37px] w-[36px]"
              style={{
                background:
                  "radial-gradient(circle at 0 0, transparent 35px, #F8F8F8 36px)",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 -left-[36px] h-[36px] w-[37px]"
              style={{
                background:
                  "radial-gradient(circle at 0 0, transparent 35px, #F8F8F8 36px)",
              }}
            />

            <div className="flex w-[230px] flex-col gap-[23px]">
              <h2 className="text-[48px] font-light uppercase leading-[1.06] text-[#222222]">
                <Link
                  href={data.product.actionHref}
                  className="transition-opacity hover:opacity-75"
                >
                  {data.product.title}
                </Link>
              </h2>
              <p className="mt-0 text-[24px] font-normal leading-[1.22] text-[#222222]/80">
                {data.product.desktopDescription}
              </p>
              <div className="mt-0">
                <AddToCartButton
                  productId={data.product.productId}
                  className="min-w-[200px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
