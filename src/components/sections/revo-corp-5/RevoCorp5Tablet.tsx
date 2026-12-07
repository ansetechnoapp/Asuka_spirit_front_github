import {
  AddToCartButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { REVO_CORP_5_DATA } from "./revo-corp-5.data";

export function RevoCorp5Tablet() {
  return (
    <div className="mt-[104px] px-[14px] pt-[8px]">
      <h2 className="whitespace-nowrap text-[70px] font-light leading-[1.08] tracking-[-0.01em] text-[#222222]">
        {REVO_CORP_5_DATA.title}
      </h2>
      <p className="mt-[23px] text-[21.5px] font-light leading-[1.2] text-[#777777]">
        {REVO_CORP_5_DATA.description}
      </p>
      <div className="mt-[20px] flex flex-wrap items-center gap-x-5 gap-y-2">
        <AddToCartButton
          productId={REVO_CORP_5_DATA.productId}
          className="!h-[52px] !min-w-[183px] !rounded-[12px] !px-4 !text-[16px]"
        />
        <TextArrowLink href={REVO_CORP_5_DATA.actionHref} className="!text-[15px]">
          {REVO_CORP_5_DATA.actionLabel}
        </TextArrowLink>
      </div>
    </div>
  );
}
