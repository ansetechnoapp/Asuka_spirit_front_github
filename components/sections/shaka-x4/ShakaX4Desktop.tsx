import {
  CategoryPill,
  EnSavoirPlusButton,
} from "@/components/ui/AsukaUI";
import { SHAKA_X4_DATA } from "./shaka-x4.data";

export function ShakaX4Desktop() {
  return (
    <>
      <div className="absolute right-0 top-0">
        <EnSavoirPlusButton href={SHAKA_X4_DATA.actionHref} />
      </div>
      <CategoryPill>{SHAKA_X4_DATA.category}</CategoryPill>
      <h2 className="mt-[28px] text-[clamp(40px,6.75vw,96px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222]">
        {SHAKA_X4_DATA.desktopTitle[0]}
        <br />
        {SHAKA_X4_DATA.desktopTitle[1]}
      </h2>
      <p className="mt-[32px] text-[48px] font-normal leading-[1.2] text-[#222222]">
        {SHAKA_X4_DATA.desktopDescriptionLines[0]}
        <br />
        {SHAKA_X4_DATA.desktopDescriptionLines[1]}
      </p>
    </>
  );
}
