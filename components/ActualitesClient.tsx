"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ARTICLES, type ArticleCategory } from "@/data/actualites";
import { FIGMA_GRADIENTS, getArticleVisual } from "@/data/figma-assets";
import { ArrowUpRightIcon } from "@/components/Icons";
import { Product3DPreview } from "@/components/Product3DPreview";

const AGENDA_EVENTS = [
  {
    id: "evt-1",
    day: "25",
    month: "OCT",
    title: "Asuka Tech Day 2026",
    place: "Palais des Congrès, Cotonou · 9 h à 18 h",
  },
  {
    id: "evt-2",
    day: "08",
    month: "NOV",
    title: "Atelier « Protéger ses données »",
    place: "Centre numérique d’Abomey-Calavi · 15 h",
  },
  {
    id: "evt-3",
    day: "22",
    month: "NOV",
    title: "Inauguration du centre de Parakou",
    place: "École primaire publique de Banikanni · 10 h",
  },
];

const MOBILE_LIST_SLUGS = [
  "benin-connecte-12-centres",
  "5-reflexes-batterie-portable",
  "digit-access-500-eleves",
  "ecran-fissure-que-faire",
];

function formatShortDayMonth(dateShort: string): string {
  return dateShort.replace(/\s+2026$/, "");
}

export function ActualitesClient() {
  const [category, setCategory] = useState<ArticleCategory>("Tout");
  const [registeredIds, setRegisteredIds] = useState<string[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterFeedback, setNewsletterFeedback] = useState("");

  const featuredArticle = ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
  const sidebarArticles = ARTICLES.filter((a) => a.sidebarHighlight);
  const gridBase = ARTICLES.filter((a) => !a.featured && !a.sidebarHighlight);

  const filteredGrid = useMemo(() => {
    if (category === "Tout") return gridBase;
    return ARTICLES.filter((a) => a.filterCategory === category);
  }, [category, gridBase]);

  // Liste compacte Mobile (Figma M · Actualités 72:18130..18149)
  const mobileCompactList = useMemo(() => {
    if (category === "Tout") {
      return MOBILE_LIST_SLUGS.map((slug) =>
        ARTICLES.find((a) => a.slug === slug)
      ).filter((item): item is NonNullable<typeof item> => Boolean(item));
    }
    return ARTICLES.filter((a) => a.filterCategory === category);
  }, [category]);

  const featuredVisual = getArticleVisual(featuredArticle, 0);

  function toggleRegister(id: string) {
    setRegisteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterFeedback("Veuillez saisir une adresse e-mail valide.");
      return;
    }
    setNewsletterFeedback(
      "Inscription confirmée ! Vous recevrez notre prochaine édition mensuelle."
    );
    setNewsletterEmail("");
  }

  return (
    <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[28px] px-[20px] pb-[48px] pt-[24px] md:gap-[40px] md:px-[40px] md:pb-[64px] desktop:gap-[56px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
      {/* En-tête + Filtres */}
      <section className="flex flex-col justify-between gap-[20px] desktop:flex-row desktop:items-end desktop:gap-[24px]">
        <div className="flex flex-col items-start gap-[14px]">
          <span className="hidden h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre md:inline-flex">
            Actualités &amp; communauté
          </span>
          <h1 className="max-w-[900px] text-[32px] font-light leading-[35.2px] text-encre md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
            Ce qui se passe chez Asuka
          </h1>
        </div>

        {/* Puces arrondies Mobile (Figma M · Actualités 72:18116) */}
        <div className="no-scrollbar flex w-full items-center gap-[8px] overflow-x-auto md:hidden">
          {(["Tout", "Événements", "Blog", "Lancements"] as const).map(
            (tab) => {
              const active = category === tab;
              return (
                <button
                  key={`m-${tab}`}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-[14px] py-[8px] text-[14px] font-semibold leading-[21px] transition-colors ${
                    active
                      ? "bg-encre text-blanc"
                      : "border border-ligne bg-blanc text-encre hover:border-encre"
                  }`}
                >
                  {tab}
                </button>
              );
            }
          )}
        </div>

        {/* Segments Desktop & Tablette (Figma Actualités 72:16234) */}
        <div className="hidden w-fit items-center gap-[4px] overflow-x-auto rounded-[12px] bg-surface p-[4px] md:inline-flex">
          {(["Tout", "Événements", "Blog", "Lancements"] as const).map(
            (tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`whitespace-nowrap rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                    active
                      ? "bg-blanc font-semibold text-encre"
                      : "font-normal text-encre-70 hover:text-encre"
                  }`}
                >
                  {tab}
                </button>
              );
            }
          )}
        </div>
      </section>

      {/* =====================================================================
          MOBILE (< 768px) — M · Actualités (Figma 72:18092)
         ===================================================================== */}
      <div className="flex flex-col gap-[28px] md:hidden">
        {category === "Tout" && (
          <Link
            href={`/actualites/${featuredArticle.slug}`}
            className="group flex flex-col items-start gap-[12px]"
          >
            <div className="relative h-[260px] w-full overflow-hidden rounded-[20px] bg-surface">
              <Image
                src={featuredVisual.src}
                alt={featuredArticle.title}
                fill
                priority
                sizes="100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
              Événement · 25 oct.
            </span>

            <h2 className="text-[24px] font-normal leading-[31.2px] text-encre">
              {featuredArticle.title}
            </h2>
          </Link>
        )}

        <div className="flex flex-col gap-[28px]">
          {mobileCompactList.map((art, idx) => {
            const vis = getArticleVisual(art, idx);
            return (
              <Link
                key={`m-row-${art.slug}`}
                href={`/actualites/${art.slug}`}
                className="group flex items-start gap-[14px]"
              >
                <div
                  className={`relative h-[90px] w-[110px] shrink-0 overflow-hidden rounded-[14px] ${
                    vis.isPhoto ? "bg-surface" : "bg-blanc p-2"
                  }`}
                >
                  <Image
                    src={vis.src}
                    alt={art.title}
                    fill
                    sizes="110px"
                    className={`${
                      vis.isPhoto ? "object-cover" : "object-contain p-2"
                    } transition-transform duration-300 group-hover:scale-[1.04]`}
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {art.badge} · {formatShortDayMonth(art.dateShort)}
                  </span>
                  <h3 className="text-[14px] font-semibold leading-[21px] text-encre transition-opacity group-hover:opacity-75">
                    {art.title}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          DESKTOP & TABLETTE (>= 768px) — Actualités (Figma 72:16234)
         ===================================================================== */}
      <div className="hidden flex-col gap-[40px] md:flex desktop:gap-[56px]">
        {/* À la une (visible quand filtre Tout) */}
        {category === "Tout" && (
          <section className="grid grid-cols-1 items-start gap-[32px] desktop:grid-cols-[minmax(0,1fr)_444px]">
            {/* Article à la une — Photo / 17 Figma plein cadre */}
            <Link
              href={`/actualites/${featuredArticle.slug}`}
              className="group flex flex-col gap-[16px]"
            >
              <div className="shadow-figma-card relative h-[380px] w-full overflow-hidden rounded-[24px] desktop:h-[480px] desktop:rounded-[32px]">
                <Image
                  src={featuredVisual.src}
                  alt={featuredArticle.title}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 840px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-[10px]">
                <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
                  {featuredArticle.badge}
                </span>
                <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                  {featuredArticle.date}
                </span>
              </div>

              <h2 className="text-[24px] font-light leading-[30px] text-encre transition-opacity group-hover:opacity-75 desktop:text-[32px] desktop:leading-[35.2px]">
                {featuredArticle.title}
              </h2>
              <p className="text-[16px] font-light leading-[24px] text-encre-70 desktop:text-[20px] desktop:leading-[30px]">
                {featuredArticle.excerpt}
              </p>
              <span className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre">
                <span>Lire l&apos;article</span>
                <ArrowUpRightIcon size={16} />
              </span>
            </Link>

            {/* 3 Autres titres à droite — Photos Figma 6, 0, 15 */}
            <div className="flex flex-col gap-[20px]">
              {sidebarArticles.map((item, idx) => {
                const vis = getArticleVisual(item, idx);
                return (
                  <Link
                    key={item.slug}
                    href={`/actualites/${item.slug}`}
                    className="group flex items-start gap-[16px]"
                  >
                    <div className="relative h-[110px] w-[150px] shrink-0 overflow-hidden rounded-[16px] bg-surface">
                      <Image
                        src={vis.src}
                        alt={item.title}
                        fill
                        sizes="150px"
                        className={`${
                          vis.isPhoto
                            ? "object-cover"
                            : "object-contain p-3"
                        } transition-transform duration-300 group-hover:scale-[1.04]`}
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-[8px]">
                      <span className="inline-flex h-[24px] items-center rounded-full bg-surface px-[12px] text-[12px] font-semibold leading-[14.4px] text-encre-70">
                        {item.badge}
                      </span>
                      <h3 className="text-[16px] font-semibold leading-[24px] text-encre transition-opacity group-hover:opacity-75">
                        {item.title}
                      </h3>
                      <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                        {item.dateShort}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Derniers articles (grille 3 colonnes) */}
        <section className="flex flex-col gap-[28px] desktop:gap-[40px]">
          <h2 className="text-[32px] font-light leading-[38px] text-encre desktop:text-[48px] desktop:leading-[52.8px]">
            {category === "Tout" ? "Derniers articles" : category}
          </h2>

          <div className="grid grid-cols-1 gap-x-[24px] gap-y-[32px] md:grid-cols-2 lg:grid-cols-3 desktop:gap-x-[32px] desktop:gap-y-[48px]">
            {filteredGrid.map((art, idx) => {
              const vis = getArticleVisual(art, idx);
              return (
                <Link
                  key={art.slug}
                  href={`/actualites/${art.slug}`}
                  className="group flex flex-col gap-[14px]"
                >
                  <div
                    className={`shadow-figma-card relative flex h-[240px] w-full items-center justify-center overflow-hidden desktop:h-[260px] ${
                      vis.isPhoto
                        ? "rounded-[24px] bg-surface"
                        : "rounded-[29px] bg-blanc p-[24px]"
                    }`}
                  >
                    {vis.isPhoto ? (
                      <Image
                        src={vis.src}
                        alt={art.title}
                        fill
                        sizes="(max-width: 1200px) 50vw, 417px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <Product3DPreview
                        src={vis.src}
                        alt={art.title}
                        sizes="215px"
                        className="h-[200px] w-[200px] desktop:h-[215px] desktop:w-[215px]"
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-[10px]">
                    <span className="inline-flex h-[24px] items-center rounded-full bg-surface px-[12px] text-[12px] font-semibold leading-[14.4px] text-encre-70">
                      {art.badge}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {art.dateShort}
                    </span>
                  </div>

                  <h3 className="text-[20px] font-semibold leading-[26px] text-encre transition-opacity group-hover:opacity-75">
                    {art.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Agenda (bg:#FFFFFF, r:32px, pad:32/40) */}
        <section className="shadow-figma-card flex flex-col gap-[20px] rounded-[24px] bg-blanc p-[24px] desktop:rounded-[32px] desktop:px-[40px] desktop:py-[32px]">
          <h2 className="text-[28px] font-light leading-[34px] text-encre desktop:text-[32px] desktop:leading-[38.4px]">
            Agenda
          </h2>

          <div className="flex flex-col divide-y divide-ligne">
            {AGENDA_EVENTS.map((evt) => {
              const registered = registeredIds.includes(evt.id);
              return (
                <div
                  key={evt.id}
                  className="flex flex-col items-start justify-between gap-[16px] py-[20px] sm:flex-row sm:items-center sm:gap-[24px]"
                >
                  <div className="flex items-center gap-[20px] desktop:gap-[24px]">
                    <div className="flex h-[64px] w-[72px] shrink-0 flex-col items-center justify-center rounded-[16px] bg-fond">
                      <span className="text-[24px] font-normal leading-[31.2px] text-encre">
                        {evt.day}
                      </span>
                      <span className="text-[11px] font-semibold leading-[13.2px] text-encre-70">
                        {evt.month}
                      </span>
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <h3 className="text-[18px] font-semibold leading-[24px] text-encre desktop:text-[20px] desktop:leading-[26px]">
                        {evt.title}
                      </h3>
                      <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                        {evt.place}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleRegister(evt.id)}
                    className={`inline-flex h-[42px] shrink-0 items-center justify-center rounded-[10px] px-[20px] text-[14px] font-semibold leading-[14px] transition-colors ${
                      registered
                        ? "bg-[#E3F5EA] text-[#1E9E5A]"
                        : "border border-encre bg-blanc text-encre hover:bg-surface"
                    }`}
                  >
                    {registered ? "Inscrit ✓" : "Je m’inscris"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Newsletter Desktop & Tablette (Figma 72:16432) — Dégradé Aurore + texte sombre + barre blanche unifiée */}
        <section className="relative flex flex-col items-start justify-between gap-[24px] overflow-hidden rounded-[24px] p-[24px] text-encre md:p-[40px] desktop:flex-row desktop:items-center desktop:gap-[32px] desktop:rounded-[32px] desktop:p-[48px]">
          <Image
            src={FIGMA_GRADIENTS.aurore}
            alt=""
            fill
            sizes="(max-width: 1512px) 100vw, 1316px"
            className="pointer-events-none object-cover"
          />
          <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-[8px]">
            <h2 className="text-[26px] font-light leading-[33px] text-encre desktop:text-[28px] xl:whitespace-nowrap xl:text-[32px] xl:leading-[35.2px]">
              Recevez l&apos;essentiel, une fois par mois
            </h2>
            <p className="text-[16px] font-light leading-[24px] text-encre-80 desktop:text-[18px] xl:text-[20px] xl:leading-[30px]">
              Nouveautés, conseils et invitations. Pas de spam, promis.
            </p>
          </div>

          <div className="relative z-10 flex w-full shrink-0 flex-col gap-[8px] desktop:w-[390px] xl:w-[480px]">
            <form
              onSubmit={handleNewsletter}
              className="flex h-[60px] w-full items-center gap-[8px] rounded-[16px] bg-blanc p-[6px] pl-[20px]"
            >
              <label htmlFor="news-email" className="sr-only">
                Votre e-mail
              </label>
              <input
                id="news-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Votre e-mail"
                className="w-full flex-1 bg-transparent text-[16px] leading-[24px] text-encre placeholder:text-[#9B9B9B] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
              >
                S&apos;abonner
              </button>
            </form>
            {newsletterFeedback && (
              <p role="status" className="text-[12px] font-semibold text-[#1E9E5A]">
                {newsletterFeedback}
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
