import { SHAKA_X4_DATA } from "./shaka-x4.data";

export function ShakaX4Mobile() {
  return (
    <>
      <h2 className="mt-[22px] text-[clamp(40px,9.8vw,48px)] font-light leading-[1.03] tracking-[-0.01em] text-[#222222]">
        {SHAKA_X4_DATA.title}
      </h2>
      <p className="mt-[22px] text-[24px] font-light leading-[1.2] text-[#222222]">
        {SHAKA_X4_DATA.description}
      </p>
    </>
  );
}
