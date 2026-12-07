import {
  AddToCartButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { REVO_CORP_5_DATA } from "./revo-corp-5.data";

export function RevoCorp5Mobile() {
  return (
    <div className="pt-[22px]">
      <h2 className="whitespace-nowrap text-[clamp(30px,8.2vw,48px)] font-light leading-[1.1] tracking-[-0.01em] text-[#222222]">
        {REVO_CORP_5_DATA.title}
      </h2>
      <p className="mt-[12px] text-[16px] font-light leading-[1.35] text-[#222222]">
        {REVO_CORP_5_DATA.description}
      </p>
      <div className="mt-[18px] flex flex-wrap items-center gap-x-5 gap-y-2">
        <AddToCartButton
          productId={REVO_CORP_5_DATA.productId}
          className="!h-[48px] !min-w-[164px] !rounded-[12px] !px-4 !text-[14px]"
        />
        <TextArrowLink href={REVO_CORP_5_DATA.actionHref} className="!text-[14px]">
          {REVO_CORP_5_DATA.actionLabel}
        </TextArrowLink>
      </div>
    </div>
  );
}
