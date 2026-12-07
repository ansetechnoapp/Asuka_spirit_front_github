import { HeroDesktop } from "./hero/HeroDesktop";
import { HERO_DATA } from "./hero/hero.data";
import { HeroMobile } from "./hero/HeroMobile";
import { HeroTablet } from "./hero/HeroTablet";

export function HeroSection() {
  return (
    <div id="ordinateurs">
      <div className="md:hidden">
        <HeroMobile data={HERO_DATA} />
      </div>
      <div className="hidden md:block xl:hidden">
        <HeroTablet data={HERO_DATA} />
      </div>
      <div className="hidden xl:block">
        <HeroDesktop data={HERO_DATA} />
      </div>
    </div>
  );
}
