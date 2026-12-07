import { CategoryPill, PrimaryButton } from "@/components/ui/AsukaUI";
import "./FinalCTASection.css";

type CtaBackgroundAsset = "cta-1.svg" | "cta-2.svg" | "cta-3.svg";

function CtaGradientLayer({
  asset,
  className,
}: {
  asset: CtaBackgroundAsset;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 280 200"
      preserveAspectRatio="xMidYMid slice"
    >
      <image
        href={`/images/gradients/${asset}`}
        width="280"
        height={asset === "cta-1.svg" ? "200" : "223"}
      />
    </svg>
  );
}

export function FinalCTASection() {
  return (
    <section id="cta" className="bg-[#F8F8F8] px-5 pb-[72px] pt-[84px] md:pb-[96px] md:pt-[112px] md:max-xl:px-[40px] md:max-xl:pt-[32px] md:max-xl:pb-[40px] xl:px-0 xl:pb-[110px] xl:pt-[150px]">
      <div
        className="relative mx-auto flex min-h-[420px] max-w-[1316px] flex-col items-center justify-center overflow-hidden rounded-[24px] px-5 py-[56px] text-center md:min-h-[520px] md:px-6 md:py-[76px] md:max-xl:!h-[314px] md:max-xl:!min-h-0 md:max-xl:!px-[24px] md:max-xl:!py-[24px] lg:h-[642px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <CtaGradientLayer className="absolute inset-0 h-full w-full" asset="cta-1.svg" />
          <CtaGradientLayer
            className="cta-bg-animated cta-bg-two absolute inset-0 h-full w-full"
            asset="cta-2.svg"
          />
          <CtaGradientLayer
            className="cta-bg-animated cta-bg-three absolute inset-0 h-full w-full"
            asset="cta-3.svg"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <CategoryPill className="bg-[#F2F2F2] md:max-xl:!h-[24px] md:max-xl:!px-3 md:max-xl:!text-[11px]">Prêt à passer</CategoryPill>

          <h2 className="mt-[24px] text-[clamp(38px,6.35vw,96px)] font-light leading-[1.03] tracking-[-0.01em] text-white md:mt-[30px] md:max-xl:!mt-[14px] md:max-xl:!text-[clamp(44px,6.35vw,52px)]">
            AU NIVEAU
            <br className="md:hidden xl:block" />
            SUPÉRIEUR ?
          </h2>

          <p className="mt-[22px] max-w-[520px] text-[14px] font-normal leading-[1.4] text-white md:mt-[28px] md:text-[20px] md:max-xl:!mt-[12px] md:max-xl:!max-w-full md:max-xl:!text-[14px]">
            Ne vous contentez pas de suivre le progrès.
            <br className="hidden sm:block md:hidden xl:block" />
            Soyez celui qui le crée avec Asuka Spirit.
          </p>

          <div className="mt-[26px] md:mt-[34px] md:max-xl:!mt-[14px]">
            <PrimaryButton href="/contact" className="min-w-[180px] md:max-xl:!h-[48px] md:max-xl:!text-[13px]">
              Nous contacter
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
