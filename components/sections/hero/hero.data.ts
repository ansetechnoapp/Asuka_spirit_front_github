import type { HeroData } from "./hero.types";

export const HERO_DATA: HeroData = {
  badges: {
    desktopPrefix: "Édition ",
    desktopYear: "2026",
    desktopSuffix: " : La Puissance Maîtrisée",
    tablet: "Nouveau · Shango R pro",
    mobile: "Nouveau · Shango R pro",
  },
  title: {
    firstLine: "L'INNOVATION",
    connector: "POUR",
    ending: "TOUS.",
  },
  description:
    "Asuka Spirit n’est pas seulement une marque de technologie. Offrir l’excellence informatique mondiale aux esprits créatifs et professionnels qui refusent de faire des compromis.",
  primaryAction: {
    label: "Découvrir les produits",
    href: "/boutique",
  },
  video: {
    src: "/images/hero/video-accueille.mp4",
    label: "Présentation SHANGO R PRO",
  },
  placeholderImageSrc:
    "/images/hero/ab17a551290560ab3bd4fd5f07fb4de4c9d12b2f.png",
  decorations: {
    heartSrc: "/images/hero/visagecoeur.gif",
    bicepsSrc: "/images/hero/biceps.gif",
  },
  product: {
    productId: "chango-r",
    title: "Shango R pro",
    desktopDescription: "Conçue pour les professionnels",
    description:
      "Conçue pour les professionnels qui ne transigent pas sur la puissance.",
    actionLabel: "Découvrir le Shango R pro",
    actionHref: "/boutique/chango-r",
  },
};
