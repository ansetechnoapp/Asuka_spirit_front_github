import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowUpRightIcon } from "@/components/Icons";
import { FIGMA_GRADIENTS, VITRINE_PHOTOS } from "@/data/figma-assets";

const KEY_FIGURES = [
  {
    value: "12",
    label: "Centres numériques au Bénin",
    mobileLabel: "centres numériques ouverts",
  },
  {
    value: "3.500",
    label: "Personnes formées au numérique",
    mobileLabel: "personnes formées",
  },
  {
    value: "40",
    label: "Écoles et lieux de culte équipés",
    mobileLabel: "écoles et lieux de culte équipés",
  },
  {
    value: "24/7",
    label: "Assistance via Docteur Asuka",
    mobileLabel: "assistance Docteur Asuka",
  },
];

const PROGRAMS = [
  {
    badge: "En cours",
    title: "Bénin Connecté",
    description:
      "Des ordinateurs et une connexion fiable pour les communes, afin que chaque citoyen accède aux services numériques.",
    mobileDescription:
      "Des ordinateurs et une connexion fiable pour que chaque commune accède aux services numériques.",
    image: VITRINE_PHOTOS.programmesCard1,
  },
  {
    badge: "Inscriptions ouvertes",
    title: "Digit Access",
    description:
      "Un programme d’accès aux équipements pour les élèves et étudiants, avec des conditions adaptées à chaque famille.",
    mobileDescription:
      "L’accès aux équipements pour les élèves et étudiants, avec des conditions adaptées à chaque famille.",
    image: VITRINE_PHOTOS.programmesCard2,
  },
  {
    badge: "12 centres",
    title: "Centre Informatique Communautaire",
    description:
      "Des centres installés dans les écoles, lieux religieux et foyers, entièrement équipés, avec formations et assistance continue.",
    mobileDescription:
      "Des centres équipés dans les écoles, lieux religieux et foyers, avec formations et assistance continue.",
    image: VITRINE_PHOTOS.programmesCard3,
  },
];

const STEPS = [
  {
    num: "01",
    title: "Vous nous contactez",
    desc: "Une école, une paroisse, une mosquée ou une association nous présente son projet.",
  },
  {
    num: "02",
    title: "On étudie ensemble",
    desc: "Visite du lieu, besoins en équipement et en connexion, plan de formation.",
  },
  {
    num: "03",
    title: "On installe et on forme",
    desc: "Ordinateurs, réseau, logiciels et premières sessions de formation sur place.",
  },
  {
    num: "04",
    title: "On reste à vos côtés",
    desc: "Assistance continue via Docteur Asuka et suivi de l’impact chaque trimestre.",
  },
];

export default function ProgrammesPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />

      <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[40px] px-[20px] pb-[48px] pt-[24px] md:gap-[56px] md:px-[40px] md:pb-[64px] desktop:gap-[96px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
        {/* Hero — Desktop (72:15752) & Mobile M · Programmes (72:17850, 460px) */}
        <section className="relative flex h-[460px] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-encre p-[20px] text-blanc md:h-auto md:min-h-[460px] md:p-[40px] desktop:min-h-[560px] desktop:rounded-[32px] desktop:p-[64px]">
          <Image
            src={VITRINE_PHOTOS.programmesHero}
            alt="Africa Connected — Programmes ASUKA SPIRIT"
            fill
            priority
            sizes="(max-width: 1512px) 100vw, 1316px"
            className="pointer-events-none object-cover"
          />
          <div
            aria-hidden="true"
            className="bg-figma-voile-mobile desktop:bg-figma-voile-desktop pointer-events-none absolute inset-0"
          />
          <div className="relative z-10 flex max-w-[760px] flex-col items-start gap-[10px] md:gap-[14px] desktop:gap-[18px]">
            <span className="inline-flex h-[26px] items-center rounded-full bg-blanc/[0.18] px-[14px] text-[12px] font-semibold leading-[14.4px] text-blanc backdrop-blur-sm">
              Africa Connected
            </span>
            <h1 className="text-[32px] font-light leading-[35.2px] text-blanc md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
              <span className="md:hidden">
                Rapprocher la tech de chaque communauté
              </span>
              <span className="hidden md:inline">
                Rapprocher la technologie de chaque communauté
              </span>
            </h1>
            <p className="text-[14px] font-normal leading-[21px] text-blanc/85 md:hidden">
              Écoles équipées, jeunes formés, centres numériques ouverts.
            </p>
            <p className="hidden max-w-[620px] text-[15px] font-light leading-[24px] text-blanc/90 md:block desktop:text-[20px] desktop:leading-[30px]">
              Nos programmes équipent les écoles, forment les jeunes et ouvrent
              des centres numériques là où on en a le plus besoin.
            </p>
            <Link
              href="/contact"
              className="mt-1 hidden h-[48px] items-center justify-center rounded-[12px] bg-encre-80 px-[20px] text-[16px] font-semibold leading-[24px] text-blanc transition-colors hover:bg-encre md:inline-flex"
            >
              Devenir partenaire
            </Link>
          </div>
        </section>

        {/* 4 Chiffres clés (Mobile 72:17857: r:18px p:18px gap:4 sans ombre) */}
        <section
          aria-label="Chiffres clés Africa Connected"
          className="grid grid-cols-2 gap-[12px] md:grid-cols-4 desktop:gap-[20px]"
        >
          {KEY_FIGURES.map((fig) => (
            <div
              key={fig.label}
              className="flex flex-col gap-[4px] rounded-[18px] bg-blanc p-[18px] md:gap-[6px] md:shadow-figma-card desktop:rounded-[24px] desktop:p-[28px]"
            >
              <span className="text-[32px] font-light leading-[35.2px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
                {fig.value}
              </span>
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70 desktop:text-[14px] desktop:leading-[21px]">
                <span className="md:hidden">{fig.mobileLabel}</span>
                <span className="hidden md:inline">{fig.label}</span>
              </span>
            </div>
          ))}
        </section>

        {/* Nos programmes (M · Programmes 72:17870..17899 & Desktop 72:15752) */}
        <section className="flex flex-col gap-[32px] desktop:gap-[48px]">
          <div className="hidden flex-col items-start gap-[14px] md:flex">
            <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
              Nos programmes
            </span>
            <h2 className="text-[32px] font-light leading-[38px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
              Trois initiatives, une même ambition
            </h2>
            <p className="max-w-[700px] text-[16px] font-normal leading-[24px] text-encre-70">
              Africa Connected réunit les projets qu&apos;AS World Tech porte
              avec les communautés, les écoles et les collectivités.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[40px] md:gap-[24px] desktop:grid-cols-3 desktop:gap-[24px]">
            {PROGRAMS.map((prog) => (
              <article
                key={prog.title}
                className="group flex flex-col gap-[12px] md:gap-[16px]"
              >
                <div className="relative h-[240px] w-full overflow-hidden rounded-[20px] md:shadow-figma-card desktop:h-[300px] desktop:rounded-[24px]">
                  <Image
                    src={prog.image}
                    alt={prog.title}
                    fill
                    sizes="(max-width: 1200px) 100vw, 423px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="inline-flex h-[26px] w-fit items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre md:h-[24px] md:px-[12px]">
                  {prog.badge}
                </span>
                <h3 className="text-[32px] font-light leading-[35.2px] text-encre md:text-[22px] md:font-semibold md:leading-[28px]">
                  {prog.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24px] text-encre-70 md:text-[14px] md:leading-[21px]">
                  <span className="md:hidden">{prog.mobileDescription}</span>
                  <span className="hidden md:inline">{prog.description}</span>
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre hover:opacity-75 md:mt-1 md:gap-[6px]"
                >
                  <span className="md:hidden">Découvrir</span>
                  <span className="hidden md:inline">
                    Découvrir le programme
                  </span>
                  <ArrowUpRightIcon size={16} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Comment ça marche (Desktop & Tablette) */}
        <section className="hidden flex-col gap-[32px] rounded-[24px] bg-encre p-[28px] text-blanc md:flex desktop:rounded-[32px] desktop:p-[48px]">
          <div className="flex flex-col items-start gap-[12px]">
            <span className="inline-flex h-[26px] items-center rounded-full bg-blanc/15 px-[14px] text-[12px] font-semibold leading-[14.4px] text-blanc">
              Centres numériques
            </span>
            <h2 className="text-[28px] font-light leading-[34px] text-blanc desktop:text-[44px] desktop:leading-[50px]">
              Un centre ouvre en 4 étapes
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 desktop:grid-cols-4">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col gap-[10px] rounded-[20px] bg-blanc/[0.06] p-[22px]"
              >
                <span className="text-[28px] font-light text-blanc/60">
                  {step.num}
                </span>
                <h3 className="text-[18px] font-semibold leading-[24px] text-blanc">
                  {step.title}
                </h3>
                <p className="text-[14px] font-normal leading-[21px] text-blanc/80">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Témoignage avec Photo / 10 Figma (Desktop & Tablette) */}
        <section className="hidden grid-cols-1 items-center gap-[28px] rounded-[24px] bg-blanc p-[24px] md:grid md:p-[36px] desktop:grid-cols-[520px_minmax(0,1fr)] desktop:gap-[48px] desktop:rounded-[32px] desktop:p-[40px]">
          <div className="relative h-[260px] w-full overflow-hidden rounded-[20px] md:h-[340px] desktop:h-[420px] desktop:rounded-[24px]">
            <Image
              src={VITRINE_PHOTOS.programmesSide}
              alt="Centre numérique communautaire à Parakou"
              fill
              sizes="(max-width: 1200px) 100vw, 520px"
              className="object-cover"
            />
          </div>

          <blockquote className="flex flex-col gap-[20px]">
            <p className="text-[24px] font-light leading-[32px] text-encre desktop:text-[32px] desktop:leading-[42px]">
              « Avant le centre, nos élèves voyaient un ordinateur une fois par
              an. Aujourd&apos;hui, ils préparent leurs exposés et apprennent à
              coder. »
            </p>
            <footer className="text-[15px] font-semibold text-encre-70">
              Mariam K., directrice d&apos;école à Parakou
            </footer>
          </blockquote>
        </section>

        {/* Bannière CTA (Desktop & Tablette — Figma 72:15909) */}
        <section className="relative hidden flex-col items-start justify-between gap-[24px] overflow-hidden rounded-[24px] bg-encre p-[28px] text-blanc md:flex md:flex-row md:items-center md:p-[40px] desktop:rounded-[32px] desktop:p-[56px]">
          <Image
            src={FIGMA_GRADIENTS.flamme}
            alt=""
            fill
            sizes="(max-width: 1512px) 100vw, 1316px"
            className="pointer-events-none object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#121212]/45"
          />
          <div className="relative z-10 flex max-w-[680px] flex-col gap-[12px]">
            <h2 className="text-[28px] font-light leading-[34px] text-blanc desktop:text-[44px] desktop:leading-[50px]">
              Portez un centre dans votre commune
            </h2>
            <p className="text-[15px] font-light leading-[24px] text-blanc/85 desktop:text-[20px] desktop:leading-[30px]">
              Collectivités, entreprises, ONG : construisons ensemble le
              prochain centre numérique.
            </p>
          </div>
          <Link
            href="/contact"
            className="relative z-10 mt-1 inline-flex h-[48px] shrink-0 items-center justify-center rounded-[12px] bg-blanc px-[22px] text-[16px] font-semibold leading-[24px] text-encre transition-colors hover:bg-surface"
          >
            Devenir partenaire
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
