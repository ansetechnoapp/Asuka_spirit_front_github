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
    <section
      id="cta"
      className="bg-[#F8F8F8] px-[24px] py-[48px] md:px-[40px] md:py-[48px] xl:px-0 xl:pb-[110px] xl:pt-[150px]"
    >
      <div className="relative mx-auto flex w-full max-w-[520px] flex-col items-center justify-center overflow-hidden rounded-[24px] px-[24px] py-[40px] text-center md:max-w-[740px] md:px-[24px] md:py-[56px] xl:h-[642px] xl:max-w-[1316px] xl:rounded-[36px] xl:px-6 xl:py-[76px]">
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

        <div className="relative z-10 flex w-full flex-col items-center gap-[18px] xl:gap-0">
          <CategoryPill className="!h-[26px] !bg-white !px-[12px] !text-[12px] !font-semibold !leading-[1.2] xl:!h-[32px] xl:!bg-[#E9E9E9] xl:!px-[18px] xl:!text-[16px] xl:!font-normal">
            Prêt à passer
          </CategoryPill>

          <h2 className="w-full text-[32px] font-light leading-[1.1] tracking-normal text-white md:text-[48px] xl:mt-[30px] xl:text-[clamp(38px,6.35vw,96px)] xl:leading-[1.03] xl:tracking-[-0.01em]">
            AU NIVEAU
            <br className="md:hidden xl:block" />
            {" "}SUPÉRIEUR ?
          </h2>

          <p className="w-full text-[14px] font-normal leading-[1.5] text-white xl:mt-[28px] xl:max-w-[520px] xl:text-[20px] xl:leading-[1.4]">
            Ne vous contentez pas de suivre le progrès.
            <br className="hidden xl:block" />
            {" "}Soyez celui qui le crée avec Asuka Spirit.
          </p>

          <div className="xl:mt-[34px]">
            <PrimaryButton
              href="/contact"
              className="!h-[48px] !min-w-[154px] !rounded-[12px] !bg-[#222222]/80 !px-[16px] !text-[16px] !font-semibold !leading-[24px] !tracking-[-0.02em] hover:!bg-[#222222] xl:!h-[64px] xl:!min-w-[184px] xl:!rounded-[16px] xl:!px-[22px] xl:!text-[18px] xl:!tracking-normal"
            >
              Nous contacter
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
