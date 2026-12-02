export type ArticleCategory =
  | "Tout"
  | "Événements"
  | "Blog"
  | "Lancements";

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  badge: string;
  filterCategory: Exclude<ArticleCategory, "Tout">;
  date: string;
  dateShort: string;
  author: string;
  authorInitials: string;
  authorRole: string;
  readTime: string;
  image: string;
  bgClass: string;
  isProductCard?: boolean;
  featured?: boolean;
  sidebarHighlight?: boolean;
  introParagraphs: string[];
  sectionTitle: string;
  bulletPoints: string[];
  quote: string;
  quoteAuthor: string;
  closingParagraph: string;
}

export const ARTICLES: NewsArticle[] = [
  {
    slug: "asuka-tech-day-2026",
    title: "Asuka Tech Day 2026 : une journée pour imaginer la tech de demain",
    excerpt:
      "Ateliers, démonstrations de la REVO CORP 5 et rencontres avec nos ingénieurs. L’entrée est gratuite, l’inscription conseillée.",
    badge: "Événement",
    filterCategory: "Événements",
    date: "25 octobre 2026 · Cotonou",
    dateShort: "12 oct. 2026",
    author: "Nadia Adjovi",
    authorInitials: "NA",
    authorRole: "Équipe communication",
    readTime: "4 min de lecture",
    image: "/assets/products/revo-corp-5.png",
    bgClass: "from-[#1E242E] via-[#2A313E] to-[#1A1A1A]",
    featured: true,
    introParagraphs: [
      "Le 25 octobre, le Palais des Congrès de Cotonou accueille la deuxième édition de l’Asuka Tech Day. Une journée entière pour toucher, tester et comprendre les technologies qui changent déjà notre quotidien.",
      "Au programme : des démonstrations de la REVO CORP 5 et de la nouvelle AS WATCH 3, des ateliers pratiques animés par nos ingénieurs, et un espace dédié aux étudiants qui veulent se lancer dans le numérique.",
    ],
    sectionTitle: "Ce qui vous attend",
    bulletPoints: [
      "Des ateliers de 45 minutes : sécurité des données, bureautique, création de contenu.",
      "Un stand Docteur Asuka pour un diagnostic gratuit de vos appareils.",
      "Des offres spéciales AS Pay valables uniquement pendant l’événement.",
    ],
    quote:
      "« Notre objectif, c’est que chacun reparte en ayant appris quelque chose d’utile pour son travail ou ses études. »",
    quoteAuthor: "Koffi Adandé, directeur innovation",
    closingParagraph:
      "L’entrée est gratuite, mais les places aux ateliers sont limitées. Réservez la vôtre dès maintenant depuis votre espace client ou sur place le jour J.",
  },
  {
    slug: "salon-africa-tech-lome",
    title: "Retour en images sur le salon Africa Tech de Lomé",
    excerpt:
      "Trois jours de rencontres avec les acteurs du numérique ouest-africain et plus de 600 tests de nos gammes REVO et AS WATCH.",
    badge: "Événement",
    filterCategory: "Événements",
    date: "18 sept. 2026",
    dateShort: "18 sept. 2026",
    author: "Nadia Adjovi",
    authorInitials: "NA",
    authorRole: "Équipe communication",
    readTime: "3 min de lecture",
    image: "/assets/products/shaka-x4.png",
    bgClass: "from-[#EFEFEF] to-[#E0E0E0]",
    sidebarHighlight: true,
    introParagraphs: [
      "L’équipe AS World Tech était présente au salon Africa Tech de Lomé pour présenter nos ordinateurs REVO, nos lunettes connectées SHAKA X4 et nos solutions de financement AS Pay.",
      "Les échanges avec les entrepreneurs, enseignants et étudiants togolais confirment un besoin fort : du matériel neuf, fiable et réparable localement.",
    ],
    sectionTitle: "Les temps forts du salon",
    bulletPoints: [
      "Plus de 600 visiteurs ont testé la REVO CORP 5 et les SHAKA X4 sur notre stand.",
      "Deux tables rondes sur l’équipement numérique des universités en Afrique de l’Ouest.",
      "Signature de nouveaux partenariats logistiques et SAV pour la sous-région.",
    ],
    quote:
      "« Voir la curiosité et l’enthousiasme des jeunes développeurs à Lomé nous donne encore plus d’énergie pour la suite. »",
    quoteAuthor: "Sébastien K., responsable partenariats",
    closingParagraph:
      "Merci à tous ceux qui sont passés nous voir. Prochain rendez-vous : l’Asuka Tech Day à Cotonou le 25 octobre.",
  },
  {
    slug: "benin-connecte-12-centres",
    title: "Bénin Connecté : 12 nouveaux centres numériques ouverts",
    excerpt:
      "Avec le programme Africa Connected, 12 nouvelles communes disposent désormais d’un espace équipé et connecté.",
    badge: "Programmes",
    filterCategory: "Événements",
    date: "5 oct. 2026",
    dateShort: "5 oct. 2026",
    author: "Nadia Adjovi",
    authorInitials: "NA",
    authorRole: "Équipe communication",
    readTime: "4 min de lecture",
    image: "/assets/products/chango-r.png",
    bgClass: "from-[#E6EDFC] to-[#DAE5FA]",
    sidebarHighlight: true,
    introParagraphs: [
      "Douze nouveaux Centres Informatiques Communautaires viennent d’ouvrir leurs portes grâce au programme Bénin Connecté, en collaboration avec les écoles et collectivités locales.",
      "Chaque centre est doté de postes REVO CORP, d’une connexion haut débit et d’un accompagnement pédagogique trimestriel.",
    ],
    sectionTitle: "Ce que cela change sur le terrain",
    bulletPoints: [
      "Accès libre aux démarches administratives et aux ressources éducatives.",
      "Sessions hebdomadaires d’initiation à la bureautique et au code.",
      "Maintenance assurée toute l’année par les équipes Docteur Asuka.",
    ],
    quote:
      "« Un centre numérique ouvert dans une commune, c’est une fenêtre immédiate sur les métiers de demain. »",
    quoteAuthor: "Mariam K., directrice d’école à Parakou",
    closingParagraph:
      "Vous représentez une école, une association ou une mairie ? Contactez-nous pour étudier l’ouverture d’un centre dans votre commune.",
  },
  {
    slug: "5-reflexes-batterie-portable",
    title: "5 réflexes pour faire durer la batterie de votre portable",
    excerpt:
      "Des gestes simples au quotidien pour préserver l’autonomie de votre FIFA R ou CHANGO R pendant plusieurs années.",
    badge: "Blog",
    filterCategory: "Blog",
    date: "2 oct. 2026",
    dateShort: "2 oct. 2026",
    author: "Équipe Docteur Asuka",
    authorInitials: "DA",
    authorRole: "Atelier technique",
    readTime: "3 min de lecture",
    image: "/assets/products/fifa-r.png",
    bgClass: "from-[#E8ECEA] to-[#DCE3DF]",
    sidebarHighlight: true,
    introParagraphs: [
      "Une batterie bien entretenue conserve plus de 80 % de sa capacité initiale même après deux ans d’utilisation intensive.",
      "Nos techniciens Docteur Asuka partagent les cinq habitudes qui font vraiment la différence au quotidien.",
    ],
    sectionTitle: "Les 5 réflexes essentiels",
    bulletPoints: [
      "Évitez de descendre régulièrement sous les 15 % avant de recharger.",
      "Utilisez une multiprise parafoudre pour protéger le chargeur des surtensions.",
      "Gardez les grilles de ventilation dégagées en posant votre PC sur une surface plane.",
    ],
    quote:
      "« La chaleur et les surtensions sont les deux premiers ennemis d’une batterie portable. »",
    quoteAuthor: "Ismaël T., technicien senior Docteur Asuka",
    closingParagraph:
      "Besoin d’un bilan batterie gratuit ? Passez à l’atelier Docteur Asuka à Cotonou quand vous voulez.",
  },
  {
    slug: "revo-corp-5-bureau-reinvente",
    title: "La REVO CORP 5 débarque : le bureau réinventé",
    excerpt:
      "Tout-en-un 23,8 pouces, processeur Intel Core i5 13e gén et silence remarquable : découvrez notre nouveau poste phare.",
    badge: "Lancement",
    filterCategory: "Lancements",
    date: "10 oct. 2026",
    dateShort: "10 oct. 2026",
    author: "Nadia Adjovi",
    authorInitials: "NA",
    authorRole: "Équipe communication",
    readTime: "4 min de lecture",
    image: "/assets/products/revo-corp-5.png",
    bgClass: "from-blanc to-blanc",
    isProductCard: true,
    introParagraphs: [
      "Pensée pour les administrations, entreprises et studios créatifs, la REVO CORP 5 réunit puissance, sobriété et encombrement minimal dans un châssis tout-en-un.",
      "Livrée avec son clavier AZERTY étanche et sa souris sans fil, elle est opérationnelle dès la sortie de boîte.",
    ],
    sectionTitle: "Les nouveautés de cette génération",
    bulletPoints: [
      "Processeur Intel Core i5-13400 (10 cœurs) et mémoire DDR5 évolutive.",
      "Stockage SSD NVMe rapide et webcam intégrée pour vos visioconférences.",
      "Éligible à AS Pay en 3, 6 ou 12 mois et à la protection Assuk Assur.",
    ],
    quote:
      "« Nous voulions un poste de bureau aussi élégant que facile à maintenir dans la durée. »",
    quoteAuthor: "Koffi Adandé, directeur innovation",
    closingParagraph:
      "La REVO CORP 5 est disponible dès maintenant en boutique et sur asukaspirit.com avec livraison en 48 h à Cotonou.",
  },
  {
    slug: "digit-access-500-eleves",
    title: "Digit Access : 500 élèves équipés pour la rentrée",
    excerpt:
      "Retour sur la distribution de rentrée qui permet à 500 élèves et étudiants de démarrer l’année avec leur propre FIFA R.",
    badge: "Programmes",
    filterCategory: "Événements",
    date: "28 sept. 2026",
    dateShort: "28 sept. 2026",
    author: "Nadia Adjovi",
    authorInitials: "NA",
    authorRole: "Équipe communication",
    readTime: "3 min de lecture",
    image: "/assets/products/fifa-r.png",
    bgClass: "from-[#EFEFEF] to-[#E3E3E3]",
    introParagraphs: [
      "À l’occasion de la rentrée scolaire et universitaire, 500 élèves et étudiants ont reçu leur ordinateur FIFA R via le programme Digit Access.",
      "Grâce à des mensualités adaptées et un accompagnement à la prise en main, chaque famille peut équiper sereinement ses enfants.",
    ],
    sectionTitle: "Un accompagnement complet",
    bulletPoints: [
      "Conditions préférentielles réservées aux élèves, étudiants et enseignants.",
      "Ateliers de prise en main inclus lors de la remise des machines.",
      "Garantie 2 ans et assistance Docteur Asuka dédiée.",
    ],
    quote:
      "« Avoir son propre ordinateur dès la rentrée change immédiatement la manière d’apprendre. »",
    quoteAuthor: "Nadia Adjovi, équipe communication",
    closingParagraph:
      "Les inscriptions pour la prochaine vague Digit Access sont ouvertes sur la page Programmes.",
  },
  {
    slug: "teletravail-choisir-portable",
    title: "Télétravail : bien choisir son ordinateur portable",
    excerpt:
      "FIFA R ou CHANGO R ? Nos critères concrets pour choisir l’ordinateur qui correspond vraiment à votre rythme de travail.",
    badge: "Blog",
    filterCategory: "Blog",
    date: "24 sept. 2026",
    dateShort: "24 sept. 2026",
    author: "Équipe produit",
    authorInitials: "EP",
    authorRole: "Conseil produit",
    readTime: "4 min de lecture",
    image: "/assets/products/chango-r.png",
    bgClass: "from-[#E6EDFC] to-[#DCE6FA]",
    introParagraphs: [
      "Pour travailler efficacement depuis chez soi ou en déplacement, trois critères comptent avant tout : le confort d’écran, l’autonomie et la fluidité en visioconférence.",
      "Voici comment trancher simplement entre nos deux modèles portables de la gamme REVO.",
    ],
    sectionTitle: "Comment choisir sans se tromper",
    bulletPoints: [
      "Bureautique, études et mobilité quotidienne : le FIFA R (14,1 pouces) est léger et endurant.",
      "Développement, création graphique et multitâche intense : le CHANGO R (Core i7, 32 Go RAM, 1 To SSD).",
      "Poste fixe principal au bureau : la REVO CORP 5 offre le meilleur confort visuel.",
    ],
    quote:
      "« Le meilleur ordinateur n’est pas le plus cher, c’est celui qui reste fluide pour votre usage quotidien. »",
    quoteAuthor: "Équipe conseil Asuka Store",
    closingParagraph:
      "Encore un doute ? Venez comparer les modèles en vrai à l’Asuka Store de Cotonou.",
  },
  {
    slug: "ecran-fissure-que-faire",
    title: "Écran fissuré ? Ce qu’il faut faire (et éviter)",
    excerpt:
      "Les bons réflexes immédiats en cas de choc sur votre ordinateur ou votre montre pour éviter d’aggraver la panne.",
    badge: "Docteur Asuka",
    filterCategory: "Blog",
    date: "19 sept. 2026",
    dateShort: "19 sept. 2026",
    author: "Équipe Docteur Asuka",
    authorInitials: "DA",
    authorRole: "Atelier technique",
    readTime: "3 min de lecture",
    image: "/assets/products/as-watch-2.png",
    bgClass: "from-[#F3EEE8] to-[#E6DED5]",
    introParagraphs: [
      "Un écran fissuré impressionne toujours, mais dans la grande majorité des cas vos données sont intactes et la réparation est rapide.",
      "Quelques précautions simples permettent d’éviter tout dommage secondaire avant le passage en atelier.",
    ],
    sectionTitle: "Les gestes recommandés",
    bulletPoints: [
      "Sauvegardez immédiatement vos fichiers importants sur un disque ou le cloud.",
      "N’appuyez pas sur la zone fissurée et évitez tout liquide nettoyant.",
      "Déclarez le sinistre depuis votre espace client si vous avez Assuk Assur.",
    ],
    quote:
      "« Un diagnostic rapide chez Docteur Asuka permet souvent un remplacement d’écran dans la journée. »",
    quoteAuthor: "Ismaël T., technicien senior Docteur Asuka",
    closingParagraph:
      "Prenez rendez-vous en ligne ou passez directement à l’atelier avec votre appareil.",
  },
  {
    slug: "as-pay-fatou-activite",
    title: "Comment AS Pay a aidé Fatou à lancer son activité",
    excerpt:
      "Portrait d’une graphiste indépendante à Cotonou qui a équipé son studio grâce au financement en 6 mois.",
    badge: "AS Pay",
    filterCategory: "Blog",
    date: "12 sept. 2026",
    dateShort: "12 sept. 2026",
    author: "Nadia Adjovi",
    authorInitials: "NA",
    authorRole: "Équipe communication",
    readTime: "3 min de lecture",
    image: "/assets/products/as-watch-1.png",
    bgClass: "from-[#E8ECEA] to-[#DCE3DF]",
    introParagraphs: [
      "Quand Fatou a décroché ses premiers gros contrats de design, son ancien ordinateur ne suivait plus. Sortir toute la somme d’un coup aurait bloqué sa trésorerie.",
      "Avec AS Pay, elle a pu repartir le jour même avec un CHANGO R et étaler son règlement sur 6 mois.",
    ],
    sectionTitle: "Ce qu’elle a apprécié avec AS Pay",
    bulletPoints: [
      "Pré-validation rapide en boutique sans paperasse inutile.",
      "Échéances claires suivies directement depuis son espace client.",
      "Possibilité de régler une mensualité en avance à tout moment.",
    ],
    quote:
      "« Mes deux premières commandes clients ont couvert mes trois premières mensualités. »",
    quoteAuthor: "Fatou B., designer indépendante à Cotonou",
    closingParagraph:
      "Simulez vous aussi votre financement en 10 secondes sur notre page AS Pay.",
  },
  {
    slug: "as-watch-3-lancement",
    title: "AS WATCH 3 : la montre de ceux qui créent le futur",
    excerpt:
      "Écran AMOLED saphir, GPS intégré, étanchéité 5 ATM et jusqu’à 14 jours d’autonomie : la nouvelle génération est arrivée.",
    badge: "Lancement",
    filterCategory: "Lancements",
    date: "1 sept. 2026",
    dateShort: "1 sept. 2026",
    author: "Nadia Adjovi",
    authorInitials: "NA",
    authorRole: "Équipe communication",
    readTime: "3 min de lecture",
    image: "/assets/products/as-watch-3.png",
    bgClass: "from-blanc to-blanc",
    isProductCard: true,
    introParagraphs: [
      "Notre montre connectée la plus avancée arrive en boutique. L’AS WATCH 3 combine verre saphir, suivi santé complet et appels Bluetooth HD.",
      "Conçue pour accompagner vos journées de travail comme vos séances de sport, elle tient jusqu’à 14 jours sur une seule charge.",
    ],
    sectionTitle: "Points clés de l’AS WATCH 3",
    bulletPoints: [
      "Écran 1,45 pouce AMOLED Saphir ultra lisible en plein soleil.",
      "Capteurs cardio, sommeil, SpO2 et GPS intégré haute précision.",
      "Étanchéité 5 ATM et socle de charge magnétique inclus.",
    ],
    quote:
      "« L’AS WATCH 3 a été pensée pour ne jamais vous ralentir, du bureau jusqu’au terrain. »",
    quoteAuthor: "Koffi Adandé, directeur innovation",
    closingParagraph:
      "Découvrez la fiche complète et commandez l’AS WATCH 3 dès aujourd’hui dans la boutique.",
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(slug: string): NewsArticle[] {
  const others = ARTICLES.filter((a) => a.slug !== slug && a.sidebarHighlight);
  if (others.length >= 3) return others.slice(0, 3);
  return ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);
}
