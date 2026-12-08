import {
  AddToCartButton,
  TextArrowLink,
} from "@/components/ui/AsukaUI";
import { REVO_CORP_5_DATA } from "./revo-corp-5.data";

export function RevoCorp5Mobile() {
  return (
    <div className="flex flex-col gap-[18px]">
      <h2 className="text-[40px] font-light leading-[1.05] tracking-normal text-[#222222]">
        {REVO_CORP_5_DATA.title}
      </h2>
      <p className="text-[20px] font-light leading-[1.5] text-[#222222]/70">
        {REVO_CORP_5_DATA.description}
      </p>
      <div className="flex flex-wrap items-center gap-x-[20px] gap-y-2">
        <AddToCartButton
          productId={REVO_CORP_5_DATA.productId}
          className="!h-[48px] !min-w-[171px] !rounded-[12px] !bg-[#222222]/80 !px-[16px] !text-[16px] !font-semibold !leading-[24px] !tracking-[-0.02em] hover:!bg-[#222222]"
        />
        <TextArrowLink
          href={REVO_CORP_5_DATA.actionHref}
          className="!min-h-0 !text-[14px] !font-semibold !leading-[1.5] [&>svg]:h-[16px] [&>svg]:w-[16px]"
        >
          {REVO_CORP_5_DATA.actionLabel}
        </TextArrowLink>
      </div>
    </div>
  );
}
