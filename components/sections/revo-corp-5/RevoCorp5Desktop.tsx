import {
  AddToCartButton,
  CategoryPill,
  EnSavoirPlusButton,
} from "@/components/ui/AsukaUI";
import { REVO_CORP_5_DATA } from "./revo-corp-5.data";

export function RevoCorp5Desktop() {
  return (
    <div className="relative h-[730px]">
      <div className="absolute right-0 top-0 z-20 h-[82px] w-[207px] rounded-bl-[36px] bg-[#F8F8F8]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-[36px] top-0 h-[36px] w-[36px]"
          style={{
            background:
              "radial-gradient(circle at 0 100%, transparent 36px, #F8F8F8 36.5px)",
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[36px] right-0 h-[36px] w-[36px]"
          style={{
            background:
              "radial-gradient(circle at 0 100%, transparent 36px, #F8F8F8 36.5px)",
          }}
        />
        <div className="absolute bottom-[20px] right-[14px]">
          <EnSavoirPlusButton
            href={REVO_CORP_5_DATA.actionHref}
            className="bg-transparent backdrop-blur-none"
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-[122px] z-10 h-[524px] w-[666px] rounded-t-[36px] bg-[#F8F8F8] px-[57px] pt-[54px]">
        <CategoryPill>
          Desktop
        </CategoryPill>
        <h2 className="mt-[16px] text-[clamp(85px,6.67vw,96px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222]">
          REVO
          <br />
          CORP 5
        </h2>
        <p className="mt-[32px] text-[48px] font-normal leading-[1.2] text-[#222222]">
          L’ordinateur de
          <br />
          bureau réinventé
        </p>
        <div className="mt-[36px]">
          <AddToCartButton
            productId={REVO_CORP_5_DATA.productId}
            className="min-w-[200px]"
          />
        </div>
      </div>
    </div>
  );
}
