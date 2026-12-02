export type EcNavIconKey =
  | "home"
  | "bell"
  | "cart"
  | "orders"
  | "card"
  | "laptop"
  | "pin"
  | "shield"
  | "layers"
  | "chat"
  | "headset"
  | "person"
  | "lock"
  | "privacy";

export interface EcNavItem {
  label: string;
  href: string;
  icon: EcNavIconKey;
  badgeKey?: "notifications" | "cart" | "claims";
}

export interface EcNavGroup {
  title: string;
  items: EcNavItem[];
}

export const EC_NAV_GROUPS: EcNavGroup[] = [
  {
    title: "Mon espace",
    items: [
      { label: "Accueil", href: "/espace-client", icon: "home" },
      {
        label: "Notifications",
        href: "/espace-client/notifications",
        icon: "bell",
        badgeKey: "notifications",
      },
    ],
  },
  {
    title: "Achats",
    items: [
      {
        label: "Panier",
        href: "/espace-client/panier",
        icon: "cart",
        badgeKey: "cart",
      },
      { label: "Commandes", href: "/espace-client/commandes", icon: "orders" },
      {
        label: "Moyens de paiement",
        href: "/espace-client/paiements",
        icon: "card",
      },
    ],
  },
  {
    title: "Mes équipements",
    items: [
      {
        label: "Appareils connectés",
        href: "/espace-client/appareils",
        icon: "laptop",
      },
      {
        label: "Localisation",
        href: "/espace-client/localisation",
        icon: "pin",
      },
      {
        label: "Assurances & garanties",
        href: "/espace-client/assurances",
        icon: "shield",
      },
      {
        label: "Services & abonnements",
        href: "/espace-client/services",
        icon: "layers",
      },
    ],
  },
  {
    title: "Aide",
    items: [
      {
        label: "Réclamations",
        href: "/espace-client/reclamations",
        icon: "chat",
        badgeKey: "claims",
      },
      {
        label: "Support & assistance",
        href: "/espace-client/support",
        icon: "headset",
      },
    ],
  },
  {
    title: "Mon compte",
    items: [
      { label: "Profil", href: "/espace-client/profil", icon: "person" },
      { label: "Sécurité", href: "/espace-client/securite", icon: "lock" },
      {
        label: "Confidentialité",
        href: "/espace-client/confidentialite",
        icon: "privacy",
      },
    ],
  },
];

export type OrderStatus = "en-route" | "en-preparation" | "livree" | "annulee";

export interface ClientOrder {
  id: string;
  date: string;
  shortDate: string;
  productName: string;
  productSlug: string;
  productImage: string;
  amountFormatted: string;
  status: OrderStatus;
  statusLabel: string;
  year: string;
}

export const CLIENT_ORDERS: ClientOrder[] = [
  {
    id: "AS-2026-1048",
    date: "10 oct. 2026",
    shortDate: "Commandée le 10 oct.",
    productName: "REVO CORP 5",
    productSlug: "revo-corp-5",
    productImage: "/assets/products/revo-corp-5.png",
    amountFormatted: "500.000 XOF",
    status: "en-route",
    statusLabel: "En route",
    year: "2026",
  },
  {
    id: "AS-2026-1002",
    date: "3 oct. 2026",
    shortDate: "Commandée le 3 oct.",
    productName: "AS WATCH 1",
    productSlug: "as-watch-1",
    productImage: "/assets/products/as-watch-1.png",
    amountFormatted: "70.000 XOF",
    status: "en-preparation",
    statusLabel: "En préparation",
    year: "2026",
  },
  {
    id: "AS-2026-0987",
    date: "28 sept. 2026",
    shortDate: "Livrée le 30 sept.",
    productName: "AS WATCH 1 × 2",
    productSlug: "as-watch-1",
    productImage: "/assets/products/as-watch-1.png",
    amountFormatted: "140.000 XOF",
    status: "livree",
    statusLabel: "Livrée",
    year: "2026",
  },
  {
    id: "AS-2026-0912",
    date: "14 sept. 2026",
    shortDate: "Livrée le 16 sept.",
    productName: "SHAKA X4",
    productSlug: "shaka-x4",
    productImage: "/assets/products/shaka-x4.png",
    amountFormatted: "200.000 XOF",
    status: "livree",
    statusLabel: "Livrée",
    year: "2026",
  },
  {
    id: "AS-2026-0855",
    date: "2 sept. 2026",
    shortDate: "Annulée le 2 sept.",
    productName: "FIFA R",
    productSlug: "fifa-r",
    productImage: "/assets/products/fifa-r.png",
    amountFormatted: "150.000 XOF",
    status: "annulee",
    statusLabel: "Annulée",
    year: "2026",
  },
  {
    id: "AS-2026-0790",
    date: "18 août 2026",
    shortDate: "Livrée le 20 août",
    productName: "FIFA R",
    productSlug: "fifa-r",
    productImage: "/assets/products/fifa-r.png",
    amountFormatted: "150.000 XOF",
    status: "livree",
    statusLabel: "Livrée",
    year: "2026",
  },
];

export type NotificationCategory =
  | "Toutes"
  | "Commandes"
  | "Sécurité"
  | "Appareils"
  | "Offres";

export interface ClientNotification {
  id: string;
  group: "today" | "week";
  category: Exclude<NotificationCategory, "Toutes">;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  tone: "info" | "danger" | "neutral" | "warning" | "success";
  icon: "truck" | "shield-lock" | "chat" | "battery" | "check-circle" | "gift";
}

export const INITIAL_NOTIFICATIONS: ClientNotification[] = [
  {
    id: "notif-1",
    group: "today",
    category: "Commandes",
    title: "Votre REVO CORP 5 est en route",
    body: "Le livreur passera demain entre 9 h et 12 h. Pensez à garder votre téléphone à portée.",
    time: "Il y a 12 min",
    unread: true,
    tone: "info",
    icon: "truck",
  },
  {
    id: "notif-2",
    group: "today",
    category: "Sécurité",
    title: "Nouvelle connexion à votre compte",
    body: "Chrome sur Windows, Porto-Novo. Si ce n’est pas vous, sécurisez votre compte maintenant.",
    time: "Il y a 2 h",
    unread: true,
    tone: "danger",
    icon: "shield-lock",
  },
  {
    id: "notif-3",
    group: "today",
    category: "Commandes",
    title: "Aïcha a répondu à votre réclamation",
    body: "Une solution vous attend pour l’écran de votre FIFA R.",
    time: "Il y a 3 h",
    unread: true,
    tone: "neutral",
    icon: "chat",
  },
  {
    id: "notif-4",
    group: "week",
    category: "Appareils",
    title: "Batterie faible sur AS WATCH 1",
    body: "Il reste 12 %. Un petit passage sur le chargeur ?",
    time: "Hier",
    unread: false,
    tone: "warning",
    icon: "battery",
  },
  {
    id: "notif-5",
    group: "week",
    category: "Commandes",
    title: "Paiement AS Pay reçu",
    body: "Échéance 2 sur 3 réglée : 45.000 XOF. Merci !",
    time: "Lundi",
    unread: false,
    tone: "success",
    icon: "check-circle",
  },
  {
    id: "notif-6",
    group: "week",
    category: "Offres",
    title: "-15 % sur les accessoires AS WATCH",
    body: "Offre réservée aux clients Premium jusqu’au 20 octobre.",
    time: "Lundi",
    unread: false,
    tone: "neutral",
    icon: "gift",
  },
];

export const CONNECTED_DEVICES_SUMMARY = [
  {
    id: "dev-fifa-r",
    name: "FIFA R de Kofi",
    image: "/assets/products/fifa-r.png",
    statusLabel: "En ligne",
    online: true,
    lastSeen: "Actif il y a 2 min · Cotonou",
  },
  {
    id: "dev-watch-1",
    name: "AS WATCH 1",
    image: "/assets/products/as-watch-1.png",
    statusLabel: "En ligne",
    online: true,
    lastSeen: "Synchronisée il y a 10 min",
  },
  {
    id: "dev-shaka-x4",
    name: "SHAKA X4",
    image: "/assets/products/shaka-x4.png",
    statusLabel: "Hors ligne",
    online: false,
    lastSeen: "Vue hier à 18 h 40",
  },
];

export const EC_NEWS_ITEMS = [
  {
    id: "news-1",
    badge: "Lancement",
    title: "Asuka Tech Day 2026 : rendez-vous le 25 octobre",
    date: "Il y a 2 jours",
    image: "/assets/products/revo-corp-5.png",
  },
  {
    id: "news-2",
    badge: "Programme",
    title: "Bénin Connecté : 12 nouveaux centres numériques ouverts",
    date: "Il y a 5 jours",
    image: "/assets/products/chango-r.png",
  },
  {
    id: "news-3",
    badge: "Événement",
    title: "Asuka Tech Day à Cotonou, le 25 octobre",
    date: "Il y a 1 semaine",
    image: "/assets/products/shaka-x4.png",
  },
];
