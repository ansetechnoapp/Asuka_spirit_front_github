import Image from "next/image";
import { Product3DViewer } from "@/components/ui/Product3DViewer";
import { RevoCorp5Desktop } from "./RevoCorp5Desktop";
import { RevoCorp5Mobile } from "./RevoCorp5Mobile";
import { RevoCorp5Tablet } from "./RevoCorp5Tablet";
import {
  REVO_CORP_5_DATA,
  REVO_CORP_5_POINTER_TRANSFORMS,
} from "./revo-corp-5.data";

export function RevoCorp5Section() {
  return (
    <article
      id="moniteurs"
      className="relative flex flex-col gap-[18px] py-[48px] xl:block xl:translate-x-[7px] xl:pb-[115px] xl:pt-0"
    >
      {/* Visuel REVO CORP 5 — Mobile (342x237.4 r:20) & Tablette (688x477.6 r:28) */}
      <div className="relative aspect-[342/237.4] w-full overflow-hidden rounded-[20px] md:rounded-[28px] xl:hidden">
        {/* Forme Subtract exacte Figma (w 99.1%, h 78.83%, top-left) */}
        <div className="pointer-events-none absolute left-0 top-0 h-[78.83%] w-[99.1%]">
          <Image
            src="/assets/figma/subtract-t-accueil-66-10848.png"
            alt=""
            fill
            loading="lazy"
            sizes="(max-width: 767px) 92vw, 740px"
            className="object-fill"
          />
        </div>

        {/* Produit 3D — positions exactes Figma Mobile (122:28806) & Tablette (122:29190) */}
        <div className="absolute left-[48.73%] top-[13.93%] z-20 h-[86.07%] w-[51.27%] md:left-[18.75%] md:top-0 md:h-[92.13%] md:w-[54.94%]">
          <Product3DViewer
            src={REVO_CORP_5_DATA.imageSrc}
            pointerTransforms={REVO_CORP_5_POINTER_TRANSFORMS}
            allowImageOverflow
            scrollZoom
            alt={REVO_CORP_5_DATA.imageAlt}
            sizes="(max-width: 767px) 52vw, 420px"
            className="object-contain drop-shadow-[0_20px_28px_rgba(0,0,0,0.14)]"
          />
        </div>
      </div>

      {/* Fond Desktop (>= 1280px) */}
      <div className="hidden xl:absolute xl:inset-x-0 xl:top-0 xl:block xl:h-[730px] xl:overflow-hidden xl:rounded-[36px]">
        <Image
          src="/assets/figma/img-degrades-signature-ciel-aae1ded1.png"
          alt=""
          fill
          loading="lazy"
          sizes="1324px"
          className="object-cover"
        />
      </div>

      <div className="md:hidden">
        <RevoCorp5Mobile />
      </div>
      <div className="hidden md:block xl:hidden">
        <RevoCorp5Tablet />
      </div>
      <div className="hidden xl:block">
        <RevoCorp5Desktop />
      </div>

      {/* Produit 3D Desktop (>= 1280px, inchange) */}
      <div className="hidden xl:absolute xl:left-auto xl:right-[4px] xl:top-[231px] xl:z-20 xl:block xl:h-[545px] xl:w-[560px]">
        <Product3DViewer
          src={REVO_CORP_5_DATA.imageSrc}
          pointerTransforms={REVO_CORP_5_POINTER_TRANSFORMS}
          allowImageOverflow
          scrollZoom
          alt={REVO_CORP_5_DATA.imageAlt}
          sizes="625px"
          className="origin-top scale-[1.27] object-contain object-bottom drop-shadow-[0_28px_36px_rgba(0,0,0,0.16)]"
        />
      </div>
    </article>
  );
}
