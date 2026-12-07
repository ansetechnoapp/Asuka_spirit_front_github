import {
  AddToCartButton,
  CategoryPill,
  EnSavoirPlusButton,
} from "@/components/ui/AsukaUI";
import { REVO_CORP_5_DATA } from "./revo-corp-5.data";

export function RevoCorp5Desktop() {
  return (
    <div className="relative h-[730px]">
      <div className="absolute right-0 top-0 z-20 h-[82px] w-[207px] rounded-bl-[24px] bg-[#F8F8F8]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[24px] top-0 h-[24px] w-[24px]"
          style={{
            background:
              "radial-gradient(circle at 0 100%, transparent 24px, #F8F8F8 24.5px)",
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[24px] right-0 h-[24px] w-[24px]"
          style={{
            background:
              "radial-gradient(circle at 0 100%, transparent 24px, #F8F8F8 24.5px)",
          }}
        />
        <div className="absolute bottom-[20px] right-[14px]">
          <EnSavoirPlusButton
            href={REVO_CORP_5_DATA.actionHref}
            className="h-[80px] w-[167px] rounded-[16px] bg-transparent px-5 text-[15px] backdrop-blur-none [&>svg]:h-[22px] [&>svg]:w-[22px]"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-[122px] z-10 h-[525px] w-[665px] rounded-t-[24px] bg-white px-[57px] pt-[54px]">
        <CategoryPill className="h-[32px] px-5 text-[15px]">
          Desktop
        </CategoryPill>
        <h2 className="mt-[40px] text-[clamp(85px,6.67vw,96px)] font-light leading-[1.17] tracking-[-0.01em] text-[#222222]">
          REVO
          <br />
          CORP 5
        </h2>
        <p className="mt-[30px] text-[48px] font-light leading-[1.2] text-[#222222]">
          L’ordinateur de
          <br />
          bureau réinventé
        </p>
        <div className="mt-[27px]">
          <AddToCartButton
            productId={REVO_CORP_5_DATA.productId}
            className="h-[64px] min-w-[200px] rounded-[14px] px-6 text-[16px]"
          />
        </div>
      </div>
    </div>
  );
}
