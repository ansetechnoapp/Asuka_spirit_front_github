import type { ProductPointerFrames } from "@/components/ui/Product3DViewer";

export const REVO_CORP_5_DATA = {
  productId: "revo-corp-5",
  title: "REVO CORP 5",
  description: "L’ordinateur de bureau réinventé",
  actionHref: "/boutique/revo-corp-5",
  actionLabel: "Voir l’ordinateur",
  imageSrc: "/images/products/revo-corp-5-angles/base.webp",
  imageAlt: "Ordinateur de bureau tout-en-un REVO CORP 5",
} as const;

export const REVO_CORP_5_POINTER_TRANSFORMS = [
  { viewBox: [400, 401], matrix: [0.992278, -0.124035, 0.0943146, 0.995542, 21.1, 42.1719] },
  { viewBox: [400, 400], matrix: [1, 0, 0.0943146, 0.995542, 14.7, 22.5] },
  { viewBox: [419, 400], matrix: [0.992278, 0.124035, 0.0943146, 0.995542, 49.1, 3.7998] },
  { viewBox: [400, 400], matrix: [0.992278, -0.124035, 0, 1, 36.4, 42.7002] },
  { viewBox: [400, 400], matrix: [1, 0, 0, 1, 30, 24] },
  { viewBox: [402, 400], matrix: [0.992278, 0.124035, 0, 1, 64.3999, 5.2998] },
  { viewBox: [400, 400], matrix: [0.992278, -0.124035, -0.0943146, 0.995542, 51.7, 61.2002] },
  { viewBox: [400, 400], matrix: [1, 0, -0.0943146, 0.995542, 45.3, 42.5] },
  { viewBox: [400, 400], matrix: [0.992278, 0.124035, -0.0943146, 0.995542, 79.7, 23.7998] },
] as const satisfies ProductPointerFrames;
