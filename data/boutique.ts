export type ProductCategory =
  | "Tout"
  | "Ordinateurs"
  | "Lunettes"
  | "Montres"
  | "Moniteurs"
  | "Accessoires";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  displayNameDesktop: string;
  gammeLabel: string;
  breadcrumbGamme: string;
  description: string;
  mobileSubtitle: string;
  priceFormatted: string;
  priceNumber: string;
  priceValue: number;
  asPayMonthly6: string;
  popularityRank: number;
  category: Exclude<ProductCategory, "Tout">;
  image: string;
  publicCibleDesktop: string;
  gammeDescription: string;
  pourQuiMobile: string;
  livraisonGarantie: string;
  dansLaBoite: string;
  desktopSpecs: ProductSpec[];
  mobileSpecs: ProductSpec[];
  variants: string[];
}

export interface FilterOption {
  id: ProductCategory;
  label: string;
  count?: number;
}

export type SortOptionId = "popular" | "price-asc" | "price-desc";

export interface SortOption {
  id: SortOptionId;
  label: string;
}

export function formatXof(amount: number): string {
  const rounded = Math.round(amount);
  const str = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${str} XOF`;
}

export const PRODUCTS: Product[] = [
  {
    id: "revo-corp-5",
    slug: "revo-corp-5",
    name: "REVO CORP 5",
    displayNameDesktop: "REVO CORP 5",
    gammeLabel: "La gamme REVO CORP",
    breadcrumbGamme: "Gamme REVO CORP",
    description: "L’ordinateur de bureau réinventé",
    mobileSubtitle:
      "L’ordinateur de bureau réinventé, pour travailler grand et longtemps.",
    priceFormatted: "750.000 XOF",
    priceNumber: "750.000",
    priceValue: 750000,
    asPayMonthly6: "125.000 XOF",
    popularityRank: 1,
    category: "Ordinateurs",
    image: "/assets/products/revo-corp-5.png",
    publicCibleDesktop:
      "Pensée pour les administrations, les entreprises et les organisations africaines. Un ordinateur puissant, élégant et durable.",
    gammeDescription:
      "La gamme REVO CORP réunit des postes tout-en-un pensés pour les bureaux, studios et administrations recherchant fiabilité, silence et maintenance simplifiée.",
    pourQuiMobile:
      "Pour les bureaux, les créatifs et les familles qui veulent un poste unique, silencieux et facile à installer.",
    livraisonGarantie:
      "Livré en 48 h à Cotonou. Garantie 2 ans pièces et main-d’œuvre avec assistance Dr. Asuka.",
    dansLaBoite:
      "REVO CORP 5, clavier AZERTY sans fil, souris sans fil, adaptateur secteur et guide de démarrage rapide.",
    desktopSpecs: [
      { label: "RAM", value: "8 GB DDR5, 2*Slots, 4800mhz" },
      { label: "ROM", value: "SSD 256 GB M.2 NVME" },
      { label: "ECRAN", value: '23.8", 527.04(W)x296.46(H)mm' },
      {
        label: "CPU",
        value:
          "Intel Core i5-13400 13th Gen, 10 Cores, 16 threads, 2.50GHz à 4.60GHz Turbo",
      },
      { label: "GPU", value: "Intel UHD Graphics 730" },
      { label: "Réseau", value: "WiFi 5 AC, Bluetooth 5.0, 10/100M/1000M LAN" },
      {
        label: "Clavier",
        value: "AZERTY, étanche, clavier numérique, sans fil",
      },
      { label: "OS", value: "Windows 11 Pro / Home 64 bits" },
      {
        label: "Connectivité",
        value:
          "1*HDMI, 1*VGA, 1*RJ45, 1*Type-C 3.0, 1*ports USB 2.0, 4*ports USB 3.2, Audio Jack, Carte SD",
      },
      { label: "Matériau", value: "Métal et Plastique" },
      { label: "Webcam", value: "Intégrée" },
    ],
    mobileSpecs: [
      { label: "Écran", value: '27" incurvé QHD' },
      { label: "Processeur", value: "Intel Core i5" },
      { label: "Mémoire", value: "16 Go DDR4" },
      { label: "Stockage", value: "SSD 1 To" },
      { label: "Webcam", value: "1080p intégrée" },
    ],
    variants: ["Standard"],
  },
  {
    id: "fifa-r",
    slug: "fifa-r",
    name: "FIFA R",
    displayNameDesktop: "FIFA R",
    gammeLabel: "La gamme REVO",
    breadcrumbGamme: "Gamme REVO",
    description: "Le portable léger du quotidien",
    mobileSubtitle:
      "Conçu pour une utilisation simple, fluide et efficace au quotidien.",
    priceFormatted: "150.000 XOF",
    priceNumber: "150.000",
    priceValue: 150000,
    asPayMonthly6: "25.000 XOF",
    popularityRank: 2,
    category: "Ordinateurs",
    image: "/assets/products/fifa-r.png",
    publicCibleDesktop:
      "Un ordinateur portable léger pensé pour les étudiants, les indépendants et les tâches bureautiques du quotidien.",
    gammeDescription:
      "La gamme REVO propose des ordinateurs portables accessibles, durables et faciles à entretenir partout en Afrique.",
    pourQuiMobile:
      "Pour les étudiants, les télétravailleurs et tous ceux qui cherchent un portable léger et fiable.",
    livraisonGarantie:
      "Livré en 48 h à Cotonou. Garantie 2 ans pièces et main-d’œuvre avec assistance Dr. Asuka.",
    dansLaBoite:
      "Ordinateur portable FIFA R, chargeur secteur, pochette de protection et guide d’utilisation.",
    desktopSpecs: [
      { label: "RAM", value: "8 GB DDR4" },
      { label: "ROM", value: "256 GB SSD" },
      { label: "ECRAN", value: "14.1 FHD IPS" },
      { label: "CPU", value: "Intel Celeron / Core" },
      { label: "Autonomie", value: "08 H" },
    ],
    mobileSpecs: [
      { label: "Écran", value: '14,1" FHD IPS' },
      { label: "Mémoire", value: "8 Go DDR4" },
      { label: "Stockage", value: "SSD 256 Go" },
      { label: "Autonomie", value: "Jusqu’à 8 h" },
      { label: "Système", value: "Windows 11" },
    ],
    variants: ["Standard"],
  },
  {
    id: "chango-r",
    slug: "chango-r",
    name: "CHANGO R",
    displayNameDesktop: "CHANGO R",
    gammeLabel: "La gamme REVO",
    breadcrumbGamme: "Gamme REVO",
    description: "Puissance et autonomie pour les pros",
    mobileSubtitle:
      "Puissance et autonomie réunies pour les professionnels exigeants.",
    priceFormatted: "550.000 XOF",
    priceNumber: "550.000",
    priceValue: 550000,
    asPayMonthly6: "91.700 XOF",
    popularityRank: 3,
    category: "Ordinateurs",
    image: "/assets/products/chango-r.png",
    publicCibleDesktop:
      "Un modèle « pro » doté d’un Intel Core i7 (13ᵉ génération), de 16 Go de RAM et d’un SSD de 1 To, parfait pour les utilisateurs exigeants.",
    gammeDescription:
      "La gamme REVO allie châssis robuste, composants récents et suivi local Dr. Asuka pour durer plusieurs années.",
    pourQuiMobile:
      "Pour les créatifs, développeurs et professionnels qui ont besoin de puissance et d’autonomie.",
    livraisonGarantie:
      "Livré en 48 h à Cotonou. Garantie 2 ans pièces et main-d’œuvre avec assistance Dr. Asuka.",
    dansLaBoite:
      "Ordinateur portable CHANGO R, chargeur rapide, documentation et carte de garantie ASUKA.",
    desktopSpecs: [
      { label: "RAM", value: "32 GB DDR4" },
      { label: "ROM", value: "1TO SSD" },
      { label: "ECRAN", value: "15.6 FHD IPS" },
      { label: "CPU", value: "CORE I7 13ᵉ GEN" },
      { label: "Autonomie", value: "07 H" },
    ],
    mobileSpecs: [
      { label: "RAM", value: "32 Go DDR4" },
      { label: "Stockage", value: "SSD 1 To" },
      { label: "Écran", value: '15,6" FHD IPS' },
      { label: "Processeur", value: "Intel Core i7 13ᵉ Gén" },
      { label: "Autonomie", value: "07 H" },
    ],
    variants: ["Standard"],
  },
  {
    id: "shaka-x4",
    slug: "shaka-x4",
    name: "SHAKA X4",
    displayNameDesktop: "SHAKA X4",
    gammeLabel: "Lunettes connectées",
    breadcrumbGamme: "Lunettes connectées",
    description: "L’avenir se porte sur le nez",
    mobileSubtitle:
      "L’avenir se porte sur le nez : audio ouvert, appels et style au quotidien.",
    priceFormatted: "200.000 XOF",
    priceNumber: "200.000",
    priceValue: 200000,
    asPayMonthly6: "33.400 XOF",
    popularityRank: 4,
    category: "Lunettes",
    image: "/assets/products/shaka-x4.png",
    publicCibleDesktop:
      "Pensées pour celles et ceux qui veulent écouter, appeler et rester connectés les mains libres sans s’isoler du monde.",
    gammeDescription:
      "Les lunettes connectées ASUKA combinent monture légère, verres protecteurs et audio directionnel discret.",
    pourQuiMobile:
      "Pour rester connecté en déplacement, au bureau ou en extérieur avec un design sobre.",
    livraisonGarantie:
      "Livré en 48 h à Cotonou. Garantie 2 ans pièces et main-d’œuvre avec assistance Dr. Asuka.",
    dansLaBoite:
      "Lunettes SHAKA X4, étui de charge, câble USB-C, chiffon microfibre et guide rapide.",
    desktopSpecs: [
      { label: "Audio", value: "Haut-parleurs directionnels" },
      { label: "Verres", value: "Protection UV400" },
      { label: "Connexion", value: "Bluetooth 5.3" },
      { label: "Autonomie", value: "08 H" },
      { label: "Poids", value: "38 g" },
    ],
    mobileSpecs: [
      { label: "Audio", value: "Directionnel ouvert" },
      { label: "Verres", value: "Protection UV400" },
      { label: "Connexion", value: "Bluetooth 5.3" },
      { label: "Autonomie", value: "Jusqu’à 8 h" },
      { label: "Poids", value: "38 g" },
    ],
    variants: ["Standard"],
  },
  {
    id: "as-watch-1",
    slug: "as-watch-1",
    name: "AS WATCH 1",
    displayNameDesktop: "AS WATCH 1",
    gammeLabel: "Montres connectées",
    breadcrumbGamme: "Montres connectées",
    description: "Pensée pour l’action",
    mobileSubtitle:
      "Pensée pour l’action : sport, santé et notifications au poignet.",
    priceFormatted: "70.000 XOF",
    priceNumber: "70.000",
    priceValue: 70000,
    asPayMonthly6: "11.700 XOF",
    popularityRank: 5,
    category: "Montres",
    image: "/assets/products/as-watch-1.png",
    publicCibleDesktop:
      "Pour bouger plus, mieux dormir et ne rater aucun appel important tout au long de la journée.",
    gammeDescription:
      "La gamme AS WATCH réunit suivi santé, appels Bluetooth et autonomie longue durée dans un design soigné.",
    pourQuiMobile:
      "Pour bouger plus, mieux dormir et ne rater aucun appel important.",
    livraisonGarantie:
      "Livré en 48 h à Cotonou. Garantie 2 ans pièces et main-d’œuvre avec assistance Dr. Asuka.",
    dansLaBoite:
      "Montre AS WATCH 1, bracelet sport, câble de charge magnétique et guide de démarrage.",
    desktopSpecs: [
      { label: "Écran", value: '1,85" AMOLED' },
      { label: "Santé", value: "Cardio, sommeil, SpO2" },
      { label: "Étanchéité", value: "IP68" },
      { label: "Autonomie", value: "Jusqu’à 7 jours" },
      { label: "Appels", value: "Bluetooth" },
    ],
    mobileSpecs: [
      { label: "Écran", value: '1,85" AMOLED' },
      { label: "Santé", value: "Cardio, sommeil, SpO2" },
      { label: "Étanchéité", value: "IP68" },
      { label: "Autonomie", value: "Jusqu’à 7 jours" },
      { label: "Appels", value: "Bluetooth" },
    ],
    variants: ["Standard"],
  },
  {
    id: "as-watch-2",
    slug: "as-watch-2",
    name: "AS WATCH 2",
    displayNameDesktop: "AS WATCH 2",
    gammeLabel: "Montres connectées",
    breadcrumbGamme: "Montres connectées",
    description: "Élégance et précision au quotidien",
    mobileSubtitle:
      "Élégance et précision au quotidien, du bureau aux sorties.",
    priceFormatted: "90.000 XOF",
    priceNumber: "90.000",
    priceValue: 90000,
    asPayMonthly6: "15.000 XOF",
    popularityRank: 6,
    category: "Montres",
    image: "/assets/products/as-watch-2.png",
    publicCibleDesktop:
      "Une montre raffinée pour suivre votre activité, recevoir vos appels et garder l’essentiel au poignet.",
    gammeDescription:
      "La gamme AS WATCH réunit suivi santé, appels Bluetooth et autonomie longue durée dans un design soigné.",
    pourQuiMobile:
      "Pour celles et ceux qui recherchent une montre élégante et polyvalente au quotidien.",
    livraisonGarantie:
      "Livré en 48 h à Cotonou. Garantie 2 ans pièces et main-d’œuvre avec assistance Dr. Asuka.",
    dansLaBoite:
      "Montre AS WATCH 2, bracelet confort, câble de charge magnétique et guide rapide.",
    desktopSpecs: [
      { label: "Écran", value: '1,45" AMOLED' },
      { label: "Santé", value: "Cardio, sommeil, SpO2" },
      { label: "Étanchéité", value: "IP68" },
      { label: "Autonomie", value: "Jusqu’à 10 jours" },
      { label: "Appels", value: "Bluetooth HD" },
    ],
    mobileSpecs: [
      { label: "Écran", value: '1,45" AMOLED' },
      { label: "Santé", value: "Cardio, sommeil, SpO2" },
      { label: "Étanchéité", value: "IP68" },
      { label: "Autonomie", value: "Jusqu’à 10 jours" },
      { label: "Appels", value: "Bluetooth HD" },
    ],
    variants: ["Standard"],
  },
  {
    id: "as-watch-3",
    slug: "as-watch-3",
    name: "AS WATCH 3",
    displayNameDesktop: "AS WATCH 3",
    gammeLabel: "Montres connectées",
    breadcrumbGamme: "Montres connectées",
    description: "Pour ceux qui créent le futur",
    mobileSubtitle:
      "Pour ceux qui créent le futur : performances avancées et finitions premium.",
    priceFormatted: "110.000 XOF",
    priceNumber: "110.000",
    priceValue: 110000,
    asPayMonthly6: "18.400 XOF",
    popularityRank: 7,
    category: "Montres",
    image: "/assets/products/as-watch-3.png",
    publicCibleDesktop:
      "Notre montre la plus complète, pensée pour les sportifs exigeants et les profils actifs.",
    gammeDescription:
      "La gamme AS WATCH réunit suivi santé, appels Bluetooth et autonomie longue durée dans un design soigné.",
    pourQuiMobile:
      "Pour les utilisateurs exigeants qui veulent autonomie, précision GPS et finitions premium.",
    livraisonGarantie:
      "Livré en 48 h à Cotonou. Garantie 2 ans pièces et main-d’œuvre avec assistance Dr. Asuka.",
    dansLaBoite:
      "Montre AS WATCH 3, bracelet premium, socle de charge magnétique et guide de démarrage.",
    desktopSpecs: [
      { label: "Écran", value: '1,45" AMOLED Saphir' },
      { label: "Santé", value: "Cardio, sommeil, SpO2, GPS" },
      { label: "Étanchéité", value: "5 ATM" },
      { label: "Autonomie", value: "Jusqu’à 14 jours" },
      { label: "Appels", value: "Bluetooth HD" },
    ],
    mobileSpecs: [
      { label: "Écran", value: '1,45" AMOLED Saphir' },
      { label: "Santé", value: "Cardio, sommeil, SpO2, GPS" },
      { label: "Étanchéité", value: "5 ATM" },
      { label: "Autonomie", value: "Jusqu’à 14 jours" },
      { label: "Appels", value: "Bluetooth HD" },
    ],
    variants: ["Standard"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAdjacentProducts(slug: string): {
  prev: Product;
  next: Product;
} {
  const current = getProductBySlug(slug) ?? PRODUCTS[0];
  const categoryList = PRODUCTS.filter((p) => p.category === current.category);
  const pool = categoryList.length >= 2 ? categoryList : PRODUCTS;
  const index = pool.findIndex((p) => p.slug === current.slug);
  const safeIdx = index === -1 ? 0 : index;
  const prev = pool[(safeIdx - 1 + pool.length) % pool.length];
  const next = pool[(safeIdx + 1) % pool.length];
  return { prev, next };
}

export const FILTERS: FilterOption[] = [
  { id: "Tout", label: "Tout voir", count: 7 },
  { id: "Ordinateurs", label: "Ordinateurs", count: 3 },
  { id: "Lunettes", label: "Lunettes", count: 1 },
  { id: "Montres", label: "Montres", count: 3 },
  { id: "Moniteurs", label: "Moniteurs" },
  { id: "Accessoires", label: "Accessoires" },
];

export const SORT_OPTIONS: SortOption[] = [
  { id: "popular", label: "Trier : les plus populaires" },
  { id: "price-asc", label: "Trier : prix croissant" },
  { id: "price-desc", label: "Trier : prix décroissant" },
];

export interface NavItem {
  label: string;
  href: string;
  hasChevron?: boolean;
  subItems?: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Ordinateurs", href: "/boutique" },
  { label: "Lunettes", href: "/boutique" },
  { label: "Montres", href: "/boutique" },
  { label: "Moniteurs", href: "/boutique" },
  { label: "Accessoires", href: "/boutique" },
  {
    label: "Services",
    href: "/services",
    hasChevron: false,
    subItems: [
      { label: "Tous nos services", href: "/services" },
      { label: "Dr. Asuka", href: "/services#docteur-asuka" },
      { label: "AS Pay", href: "/as-pay" },
      { label: "AS Assur", href: "/services#assuk-assur" },
    ],
  },
  {
    label: "Programmes",
    href: "/programmes",
    hasChevron: false,
    subItems: [
      { label: "Africa Connected", href: "/programmes" },
      { label: "AS for business", href: "/programmes" },
      { label: "AS tech for kids", href: "/programmes" },
    ],
  },
  { label: "Nous", href: "/nous" },
  { label: "Actualités", href: "/actualites" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Articles",
    links: [
      { label: "Ordinateurs", href: "/boutique" },
      { label: "Desktop", href: "/boutique/revo-corp-5" },
      { label: "Lunettes", href: "/boutique/shaka-x4" },
      { label: "Montres", href: "/boutique/as-watch-3" },
      { label: "Accessoires", href: "/boutique" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Dr. Asuka", href: "/services#docteur-asuka" },
      { label: "AS Pay", href: "/as-pay" },
      { label: "AS Assur", href: "/services#assuk-assur" },
      { label: "AS Créativity", href: "/services" },
      { label: "AS Créativity", href: "/services" },
    ],
  },
  {
    title: "Autres",
    links: [
      { label: "Inscription", href: "/inscription" },
      { label: "Connexion", href: "/connexion" },
      { label: "Contact", href: "/contact" },
      { label: "AS for business", href: "/programmes" },
      { label: "AS tech for kids", href: "/programmes" },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: "Confidentialité", href: "/cgv" },
  { label: "Mentions légales", href: "/cgv" },
  { label: "Conditions", href: "/cgv" },
];
