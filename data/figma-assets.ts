export interface ProductGalleryThumb {
  id: number;
  label: string;
  src: string;
}

/**
 * Bandes verticales colorées (calques Subtract 267x1015) derrière chaque produit
 * sur les fiches produits Desktop (1512x982) — exportées depuis Figma v1.5.0.
 */
export const PRODUCT_BAND_BG: Record<string, string> = {
  "revo-corp-5": "/assets/figma/subtract-produit-revo-corp-5-1-977.png",
  "fifa-r": "/assets/figma/subtract-produit-fifa-r-1-240.png",
  "chango-r": "/assets/figma/subtract-produit-chango-r-1-882.png",
  "shaka-x4": "/assets/figma/subtract-produit-shaka-x4-1-434.png",
  "as-watch-1": "/assets/figma/subtract-produit-as-watch-1-1-334.png",
  "as-watch-2": "/assets/figma/subtract-produit-as-watch-2-1-678.png",
  "as-watch-3": "/assets/figma/subtract-produit-as-watch-3-1-782.png",
};

/**
 * 4 angles/miniatures réels par produit (index 0 = visuel principal,
 * index 1..3 = vues exportées des vignettes Figma).
 */
export const PRODUCT_GALLERY_THUMBS: Record<string, ProductGalleryThumb[]> = {
  "revo-corp-5": [
    { id: 0, label: "Vue principale", src: "/assets/products/revo-corp-5.png" },
    {
      id: 1,
      label: "Vue angle 2",
      src: "/assets/figma/img-produit-chango-r-a-3-3-8191a8e0.png",
    },
    {
      id: 2,
      label: "Vue angle 3",
      src: "/assets/figma/img-produit-chango-r-a-3-3-6f5bf38c.png",
    },
    {
      id: 3,
      label: "Vue angle 4",
      src: "/assets/figma/img-produit-chango-r-a-3-3-90461aa5.png",
    },
  ],
  "fifa-r": [
    { id: 0, label: "Vue principale", src: "/assets/products/fifa-r.png" },
    {
      id: 1,
      label: "Vue angle 2",
      src: "/assets/figma/img-produit-fifa-r-a-3-3-3b84128e.png",
    },
    {
      id: 2,
      label: "Vue angle 3",
      src: "/assets/figma/img-produit-fifa-r-a-3-3-df8faf46.png",
    },
    {
      id: 3,
      label: "Vue angle 4",
      src: "/assets/figma/img-produit-fifa-r-a-3-3-c51867c9.png",
    },
  ],
  "chango-r": [
    { id: 0, label: "Vue principale", src: "/assets/products/chango-r.png" },
    {
      id: 1,
      label: "Vue angle 2",
      src: "/assets/figma/img-produit-chango-r-a-3-3-8191a8e0.png",
    },
    {
      id: 2,
      label: "Vue angle 3",
      src: "/assets/figma/img-produit-chango-r-a-3-3-6f5bf38c.png",
    },
    {
      id: 3,
      label: "Vue angle 4",
      src: "/assets/figma/img-produit-chango-r-a-3-3-90461aa5.png",
    },
  ],
  "shaka-x4": [
    { id: 0, label: "Vue principale", src: "/assets/products/shaka-x4.png" },
    {
      id: 1,
      label: "Vue angle 2",
      src: "/assets/figma/img-produit-shaka-x4-a-3-3-3eabcb3a.png",
    },
    {
      id: 2,
      label: "Vue angle 3",
      src: "/assets/figma/img-produit-shaka-x4-a-3-3-6bdcd53a.png",
    },
    {
      id: 3,
      label: "Vue angle 4",
      src: "/assets/figma/img-produit-shaka-x4-a-3-3-a089cea7.png",
    },
  ],
  "as-watch-1": [
    { id: 0, label: "Vue principale", src: "/assets/products/as-watch-1.png" },
    {
      id: 1,
      label: "Vue angle 2",
      src: "/assets/figma/img-produit-as-watch-1-a-3-3-abc86f43.png",
    },
    {
      id: 2,
      label: "Vue angle 3",
      src: "/assets/figma/img-produit-as-watch-1-a-3-3-0c616584.png",
    },
    {
      id: 3,
      label: "Vue angle 4",
      src: "/assets/figma/img-produit-as-watch-1-a-3-3-53d3b868.png",
    },
  ],
  "as-watch-2": [
    { id: 0, label: "Vue principale", src: "/assets/products/as-watch-2.png" },
    {
      id: 1,
      label: "Vue angle 2",
      src: "/assets/figma/img-produit-as-watch-2-a-3-3-65a721d8.png",
    },
    {
      id: 2,
      label: "Vue angle 3",
      src: "/assets/figma/img-produit-as-watch-2-a-3-3-5e260a60.png",
    },
    {
      id: 3,
      label: "Vue angle 4",
      src: "/assets/figma/img-produit-as-watch-2-a-3-3-ba67623b.png",
    },
  ],
  "as-watch-3": [
    { id: 0, label: "Vue principale", src: "/assets/products/as-watch-3.png" },
    {
      id: 1,
      label: "Vue angle 2",
      src: "/assets/figma/img-produit-as-watch-3-a-3-3-dccfb400.png",
    },
    {
      id: 2,
      label: "Vue angle 3",
      src: "/assets/figma/img-produit-as-watch-3-a-3-3-e3b791b3.png",
    },
    {
      id: 3,
      label: "Vue angle 4",
      src: "/assets/figma/img-produit-as-watch-3-a-3-3-f3b6ee63.png",
    },
  ],
};

/**
 * Formes découpées Subtract pour les cartes produits dans les Méga-menus.
 */
export const MEGAMENU_SUBTRACT_BG: Record<string, string> = {
  "revo-corp-5": "/assets/figma/subtract-carte-produit-revo-corp-5-1-4863.png",
  "fifa-r": "/assets/figma/subtract-carte-produit-fifa-r-1-4899.png",
  "chango-r": "/assets/figma/subtract-carte-produit-chango-r-1-4935.png",
  "shaka-x4": "/assets/figma/subtract-mega-menu-lunettes-1-4578.png",
  "as-watch-1": "/assets/figma/subtract-mega-menu-montres-1-4684.png",
  "as-watch-2": "/assets/figma/subtract-mega-menu-montres-1-4717.png",
  "as-watch-3": "/assets/figma/subtract-mega-menu-montres-1-4750.png",
};

/**
 * Dégradés signature exportés depuis Figma (07 · Dégradés signature).
 */
export const FIGMA_GRADIENTS = {
  aurore: "/assets/figma/img-mega-menu-montres-subtract-571fe83f.png",
  flamme: "/assets/figma/img-cta-banniere-degradee-propriete-1-variante3-805e406c.png",
  lilasOrange: "/assets/figma/img-mega-menu-lunettes-subtract-98525638.png",
  peche: "/assets/figma/img-mega-menu-montres-subtract-25cc37ef.png",
  ciel: "/assets/figma/img-mega-menu-ordinateurs-subtract-e4239810.png",
  menthe: "/assets/figma/img-mega-menu-montres-subtract-4243d177.png",
  rosee: "/assets/figma/img-mega-menu-ordinateurs-subtract-c84900ec.png",
  braise: "/assets/figma/img-mega-menu-ordinateurs-subtract-40251159.png",
  magenta: "/assets/figma/img-cta-banniere-degradee-propriete-1-par-defaut-0fdef4f0.png",
} as const;

/**
 * Visuels exacts des écrans Accès espace client (/connexion, /inscription, etc.).
 */
export const AUTH_VISUAL_ASSETS = {
  panelBg: FIGMA_GRADIENTS.aurore,
  cardSubtractDesktop: "/assets/figma/subtract-acces-connexion-66-12245.png",
  cardSubtractMobile: "/assets/figma/subtract-m-connexion-67-14021.png",
} as const;

/**
 * 3 variantes animées de CTA / Bannière dégradée (1:4433).
 */
export const CTA_BANNER_FRAMES = [
  "/assets/figma/img-cta-banniere-degradee-propriete-1-par-defaut-0fdef4f0.png",
  "/assets/figma/img-cta-banniere-degradee-propriete-1-variante2-0058576e.png",
  "/assets/figma/img-cta-banniere-degradee-propriete-1-variante3-805e406c.png",
] as const;

/**
 * Logos moyens de paiement Panier (Figma Panier 1:574 & 1:576).
 */
export const CART_PAYMENT_LOGOS = {
  fedapay: "/assets/figma/img-panier-oip-1-1-4ddb3d92.png",
  kkiapay: "/assets/figma/img-panier-oip-1-1-896dde1e.jpg",
} as const;

/**
 * Photos des 3 actualités dans EC · Accueil (Figma 66:3812, 66:3819, 66:3826).
 */
export const EC_NEWS_PHOTOS: Record<string, string> = {
  "news-1": "/assets/figma/img-09-style-photographique-photo-17-66d27d95.jpg",
  "news-2": "/assets/figma/img-09-style-photographique-photo-0-62749468.jpg",
  "news-3": "/assets/figma/img-ec-accueil-visuel-d028d06b.jpg",
};

/**
 * Photos éditoriales exactes des pages vitrine (export Figma v1.5.0).
 */
export const VITRINE_PHOTOS = {
  servicesHero: "/assets/figma/img-09-style-photographique-photo-3-ced92e96.jpg",
  servicesAsPay: "/assets/figma/img-m-services-photo-19-3f183244.jpg",
  servicesAssur: "/assets/figma/img-m-services-photo-4-fb8cb5ed.jpg",
  servicesDocteur: "/assets/figma/img-09-style-photographique-photo-7-b547333a.jpg",
  programmesHero: "/assets/figma/img-09-style-photographique-photo-0-62749468.jpg",
  programmesCard1: "/assets/figma/img-m-programmes-photo-16-0401b71c.jpg",
  programmesCard2: "/assets/figma/img-m-programmes-photo-1-e2998772.jpg",
  programmesCard3: "/assets/figma/img-m-programmes-photo-9-33b1f752.jpg",
  programmesSide: "/assets/figma/img-09-style-photographique-photo-10-67219fff.jpg",
  nousHero: "/assets/figma/img-m-nous-hero-b630464e.jpg",
  nousStory: "/assets/figma/img-nous-photo-8-5b94704c.jpg",
  nousGallery1: "/assets/figma/img-m-nous-photo-2-a8ef2edd.jpg",
  nousGallery2: "/assets/figma/img-09-style-photographique-photo-17-66d27d95.jpg",
  nousGallery3: "/assets/figma/img-m-programmes-photo-16-0401b71c.jpg",
  carrieresHero: "/assets/figma/img-m-nous-photo-2-a8ef2edd.jpg",
  actualitesFeatured: "/assets/figma/img-09-style-photographique-photo-17-66d27d95.jpg",
  contactBanner: "/assets/figma/img-09-style-photographique-photo-6-ced54897.jpg",
} as const;

/**
 * Photos éditoriales exactes pour Actualités (72:16234) & Article (72:16525).
 */
const ACTUALITES_SIDEBAR_PHOTOS = [
  "/assets/figma/img-ec-accueil-visuel-d028d06b.jpg",
  "/assets/figma/img-09-style-photographique-photo-0-62749468.jpg",
  "/assets/figma/img-09-style-photographique-photo-15-0db89fb6.jpg",
] as const;

const ACTUALITES_GRID_PHOTOS = [
  "/assets/figma/img-m-programmes-photo-1-e2998772.jpg",
  "/assets/figma/img-m-services-photo-4-fb8cb5ed.jpg",
  "/assets/figma/img-09-style-photographique-photo-7-b547333a.jpg",
  "/assets/figma/img-m-services-photo-19-3f183244.jpg",
  "/assets/figma/img-m-programmes-photo-16-0401b71c.jpg",
  "/assets/figma/img-m-programmes-photo-9-33b1f752.jpg",
] as const;

export function getArticleVisual(
  article: {
    slug: string;
    image: string;
    isProductCard?: boolean;
    featured?: boolean;
    sidebarHighlight?: boolean;
  },
  indexInGroup = 0
): { src: string; isPhoto: boolean } {
  if (article.isProductCard) {
    return { src: article.image, isPhoto: false };
  }
  if (article.featured || article.slug === "asuka-tech-day-2026") {
    return { src: VITRINE_PHOTOS.actualitesFeatured, isPhoto: true };
  }
  if (article.sidebarHighlight) {
    if (article.slug.includes("lome")) {
      return { src: ACTUALITES_SIDEBAR_PHOTOS[0], isPhoto: true };
    }
    if (article.slug.includes("benin") || article.slug.includes("centres")) {
      return { src: ACTUALITES_SIDEBAR_PHOTOS[1], isPhoto: true };
    }
    if (article.slug.includes("batterie")) {
      return { src: ACTUALITES_SIDEBAR_PHOTOS[2], isPhoto: true };
    }
    return {
      src: ACTUALITES_SIDEBAR_PHOTOS[indexInGroup % ACTUALITES_SIDEBAR_PHOTOS.length],
      isPhoto: true,
    };
  }
  let hash = 0;
  for (let i = 0; i < article.slug.length; i++) {
    hash = (hash * 31 + article.slug.charCodeAt(i)) >>> 0;
  }
  const photoIdx =
    indexInGroup > 0
      ? indexInGroup % ACTUALITES_GRID_PHOTOS.length
      : hash % ACTUALITES_GRID_PHOTOS.length;
  return { src: ACTUALITES_GRID_PHOTOS[photoIdx], isPhoto: true };
}
