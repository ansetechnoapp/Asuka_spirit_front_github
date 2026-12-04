import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowUpRightIcon, PersonIcon, ShieldCheckIcon } from "@/components/Icons";
import { RepeatIcon } from "@/components/ec/EcIcons";
import { FIGMA_GRADIENTS, VITRINE_PHOTOS } from "@/data/figma-assets";

const KEY_STATS = [
  { value: "2019", label: "année de création à Cotonou" },
  { value: "25.000+", label: "clients équipés en Afrique de l’Ouest" },
  { value: "7", label: "appareils conçus par nos équipes" },
  { value: "4,8/5", label: "note moyenne de satisfaction" },
];

const TEAM_CARDS = [
  {
    title: "Une équipe jeune",
    desc: "Ingénieurs, designers et techniciens formés au Bénin",
    image: VITRINE_PHOTOS.nousGallery1,
  },
  {
    title: "Des experts engagés",
    desc: "Ils animent ateliers et formations dans nos centres",
    image: VITRINE_PHOTOS.nousGallery2,
  },
  {
    title: "Une communauté",
    desc: "Clients, partenaires et écoles qui grandissent avec nous",
    image: VITRINE_PHOTOS.nousGallery3,
  },
];

function HeartSvg({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

export default function NousPage() {
  const values = [
    {
      title: "Accessible",
      desc: "Des prix justes et des solutions de paiement qui s’adaptent à chacun.",
      icon: <PersonIcon size={22} />,
      bgImage: FIGMA_GRADIENTS.lilasOrange,
    },
    {
      title: "Fiable",
      desc: "Des appareils testés, garantis et réparables pendant longtemps.",
      icon: <ShieldCheckIcon size={22} />,
      bgImage: FIGMA_GRADIENTS.ciel,
    },
    {
      title: "Humain",
      desc: "Une vraie équipe, joignable, qui prend le temps d’expliquer.",
      icon: <HeartSvg size={22} />,
      bgImage: FIGMA_GRADIENTS.rosee,
    },
    {
      title: "Responsable",
      desc: "Reprise, réparation et recyclage pour limiter les déchets électroniques.",
      icon: <RepeatIcon size={22} />,
      bgImage: FIGMA_GRADIENTS.menthe,
    },
  ];

  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />

      <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[48px] px-[20px] pb-[64px] pt-[24px] md:px-[40px] desktop:gap-[96px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
        {/* Hero (1316 x 600, r:32px) — Photo Hero Figma + Voile */}
        <section className="shadow-figma-elevated relative flex min-h-[460px] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-encre p-[24px] text-blanc md:p-[40px] desktop:min-h-[600px] desktop:rounded-[32px] desktop:p-[64px]">
          <Image
            src={VITRINE_PHOTOS.nousHero}
            alt="AS World Tech — Fabriquer la tech qui nous ressemble"
            fill
            priority
            sizes="(max-width: 1512px) 100vw, 1316px"
            className="pointer-events-none object-cover"
          />
          <div
            aria-hidden="true"
            className="bg-figma-voile-mobile desktop:bg-figma-voile-desktop pointer-events-none absolute inset-0"
          />

          <div className="relative z-10 flex max-w-[760px] flex-col items-start gap-[14px] desktop:gap-[18px]">
            <span className="inline-flex h-[26px] items-center rounded-full bg-blanc/[0.18] px-[14px] text-[12px] font-semibold leading-[14.4px] text-blanc backdrop-blur-sm">
              AS World Tech
            </span>
            <h1 className="text-[32px] font-light leading-[35.2px] text-blanc md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
              Fabriquer la tech qui nous ressemble
            </h1>
            <p className="max-w-[620px] text-[15px] font-light leading-[24px] text-blanc/85 desktop:text-[20px] desktop:leading-[30px]">
              Asuka Spirit est la marque d&apos;AS World Tech. Nous concevons
              des appareils fiables, accessibles et pensés pour les réalités
              africaines.
            </p>
            <Link
              href="/carrieres"
              className="mt-1 hidden h-[48px] items-center justify-center rounded-[12px] bg-encre-80 px-[16px] text-[16px] font-semibold leading-[24px] text-blanc transition-colors hover:bg-encre md:inline-flex"
            >
              Rejoindre l&apos;équipe
            </Link>
          </div>
        </section>

        {/* Notre histoire */}
        <section className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[420px_minmax(0,1fr)] desktop:gap-[64px]">
          <div className="flex flex-col items-start gap-[14px]">
            <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
              Notre histoire
            </span>
            <h2 className="text-[32px] font-light leading-[35.2px] text-encre desktop:text-[64px] desktop:leading-[67.2px]">
              Tout est parti d&apos;une frustration
            </h2>
          </div>

          <div className="flex flex-col gap-[18px] text-[16px] font-light leading-[26px] text-encre-80 desktop:text-[20px] desktop:leading-[30px]">
            <p>
              Acheter un bon ordinateur à Cotonou, c&apos;était trop souvent
              choisir entre un prix impossible et un appareil qui lâche au bout
              de six mois. Nous avons voulu changer ça.
            </p>
            <p>
              Aujourd&apos;hui, AS World Tech conçoit ses propres gammes, de la
              REVO CORP aux montres AS WATCH, et les accompagne de services qui
              simplifient la vie : paiement flexible, assurance, réparation.
            </p>
            <p>
              Notre conviction reste la même : la technologie neuve et de
              qualité doit être accessible à tous, pas seulement à quelques-uns.
            </p>
          </div>
        </section>

        {/* 4 Chiffres clés sombres */}
        <section
          aria-label="Chiffres clés AS World Tech"
          className="grid grid-cols-2 gap-[12px] md:grid-cols-4 desktop:gap-[20px]"
        >
          {KEY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-[6px] rounded-[18px] bg-encre p-[18px] text-blanc desktop:rounded-[24px] desktop:p-[28px]"
            >
              <span className="text-[32px] font-light leading-[35.2px] text-blanc desktop:text-[48px] desktop:leading-[52.8px]">
                {stat.value}
              </span>
              <span className="text-[12px] font-normal leading-[16.8px] text-blanc desktop:text-[14px] desktop:leading-[21px]">
                {stat.label}
              </span>
            </div>
          ))}
        </section>

        {/* Vision & innovation — Photo / 8 Figma (620 x 480) */}
        <section className="grid grid-cols-1 items-center gap-[32px] desktop:grid-cols-[620px_minmax(0,1fr)] desktop:gap-[48px]">
          <div className="shadow-figma-card relative h-[300px] w-full overflow-hidden rounded-[24px] desktop:h-[480px] desktop:rounded-[32px]">
            <Image
              src={VITRINE_PHOTOS.nousStory}
              alt="Innovation produit ASUKA"
              fill
              sizes="(max-width: 1200px) 100vw, 620px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-start gap-[16px]">
            <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
              Vision &amp; innovation
            </span>
            <h2 className="text-[32px] font-light leading-[38px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
              Innover là où ça compte vraiment
            </h2>
            <p className="text-[16px] font-light leading-[26px] text-encre-70 desktop:text-[20px] desktop:leading-[30px]">
              Autonomie pensée pour les coupures, écrans lisibles en plein
              soleil, protections contre les surtensions : chaque détail de nos
              produits part d&apos;un usage réel, observé sur le terrain.
            </p>
          </div>
        </section>

        {/* Engagement & valeurs (4 dégradés signature Figma) */}
        <section className="flex flex-col gap-[32px] desktop:gap-[48px]">
          <div className="flex flex-col items-start gap-[14px]">
            <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
              Engagement &amp; valeurs
            </span>
            <h2 className="text-[32px] font-light leading-[38px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
              Ce qui nous guide chaque jour
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-[12px] desktop:grid-cols-4 desktop:gap-[20px]">
            {values.map((val) => (
              <article
                key={val.title}
                className="relative flex flex-col items-start gap-[10px] overflow-hidden rounded-[18px] p-[18px] desktop:min-h-[205px] desktop:gap-[14px] desktop:rounded-[24px] desktop:p-[28px]"
              >
                <Image
                  src={val.bgImage}
                  alt=""
                  fill
                  sizes="(max-width: 1200px) 50vw, 314px"
                  className="pointer-events-none object-cover"
                />
                <span className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-blanc text-encre desktop:h-[48px] desktop:w-[48px]">
                  {val.icon}
                </span>
                <h3 className="relative z-10 text-[20px] font-semibold leading-[26px] text-encre desktop:text-[24px] desktop:font-normal desktop:leading-[31.2px]">
                  {val.title}
                </h3>
                <p className="relative z-10 hidden text-[14px] font-normal leading-[21px] text-encre-80 desktop:block">
                  {val.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Équipe (3 photos Figma : Photo / 2, Photo / 17, Photo / 16) */}
        <section className="grid grid-cols-1 gap-[24px] desktop:grid-cols-3">
          {TEAM_CARDS.map((card) => (
            <article key={card.title} className="group flex flex-col gap-[14px]">
              <div className="shadow-figma-card relative h-[240px] w-full overflow-hidden rounded-[20px] desktop:h-[320px] desktop:rounded-[24px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1200px) 100vw, 423px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="text-[20px] font-semibold leading-[26px] text-encre">
                {card.title}
              </h3>
              <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                {card.desc}
              </p>
            </article>
          ))}
        </section>

        {/* Bloc Carrières Mobile (Figma M · Nous 72:18026) */}
        <section className="flex flex-col items-start gap-[12px] md:hidden">
          <div className="relative h-[240px] w-full overflow-hidden rounded-[20px]">
            <Image
              src={VITRINE_PHOTOS.nousGallery1}
              alt="Construisez la suite avec nous"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
            Carrières
          </span>
          <h2 className="text-[32px] font-light leading-[35.2px] text-encre">
            Construisez la suite avec nous
          </h2>
          <p className="text-[16px] font-normal leading-[24px] text-encre-70">
            Ingénieurs, techniciens, vendeurs, designers : on recrute à Cotonou.
          </p>
          <Link
            href="/carrieres"
            className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre hover:opacity-75"
          >
            <span>Voir les offres</span>
            <ArrowUpRightIcon size={16} />
          </Link>
        </section>

        {/* Bannière CTA Desktop & Tablette (Figma 72:16146) — Dégradé Flamme centré sans voile */}
        <section className="relative hidden flex-col items-center justify-center gap-[18px] overflow-hidden rounded-[32px] px-[48px] py-[64px] text-center text-blanc md:flex desktop:min-h-[348px]">
          <Image
            src={FIGMA_GRADIENTS.flamme}
            alt=""
            fill
            sizes="(max-width: 1512px) 100vw, 1316px"
            className="pointer-events-none object-cover"
          />
          <h2 className="relative z-10 max-w-[900px] text-[40px] font-light leading-[46px] text-blanc desktop:text-[48px] desktop:leading-[52.8px]">
            Envie de construire la suite avec nous ?
          </h2>
          <p className="relative z-10 max-w-[700px] text-[18px] font-light leading-[28px] text-blanc desktop:text-[20px] desktop:leading-[30px]">
            Nous recrutons des talents curieux et passionnés à Cotonou.
          </p>
          <Link
            href="/carrieres"
            className="relative z-10 inline-flex h-[48px] items-center justify-center rounded-[12px] bg-encre-80 px-[16px] py-[12px] text-[16px] font-semibold leading-[24px] text-blanc transition-colors hover:bg-encre"
          >
            Voir les offres
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
