import { SHAKA_X4_DATA } from "./shaka-x4.data";

export function ShakaX4Tablet() {
  return (
    <div className="flex flex-col gap-[18px]">
      <h2 className="text-[64px] font-light leading-[1.05] tracking-normal text-[#222222]">
        {SHAKA_X4_DATA.title}
      </h2>
      <p className="text-[20px] font-light leading-[1.5] text-[#222222]/70">
        {SHAKA_X4_DATA.description}
      </p>
    </div>
  );
}
