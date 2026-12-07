import { SHAKA_X4_DATA } from "./shaka-x4.data";

export function ShakaX4Tablet() {
  return (
    <>
      <h2 className="text-[70px] font-light leading-[1.16] tracking-[-0.01em] text-[#222222]">
        {SHAKA_X4_DATA.title}
      </h2>
      <p className="mt-[16px] text-[22px] font-light leading-[1.2] text-[#777777]">
        {SHAKA_X4_DATA.description}
      </p>
    </>
  );
}
