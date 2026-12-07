import React, { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/actualites";
import { getArticleVisual } from "@/data/figma-assets";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  ArrowLeftIcon,
  CheckIcon,
  FacebookIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article.slug);
  const heroVisual = getArticleVisual(article, 0);

  return (
    <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col items-center gap-[32px] px-[20px] pb-[64px] pt-[24px] md:px-[40px] desktop:gap-[40px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
      {/* En-tete article (860px centre — Figma 72:16592) */}
      <header className="flex w-full max-w-[860px] flex-col items-center gap-[18px] text-center">
        <Link
          href="/actualites"
          className="inline-flex items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70"
        >
          <ArrowLeftIcon size={16} />
          <span>Toutes les actualités</span>
        </Link>

        <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
          {article.badge}
        </span>

        <h1 className="text-[32px] font-light leading-[38px] text-encre md:text-[42px] md:leading-[48px] desktop:text-[48px] desktop:leading-[52.8px]">
          {article.title}
        </h1>

        <div className="flex items-center gap-[12px] text-left">
          <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-encre text-[14px] font-semibold text-blanc">
            {article.authorInitials}
          </span>
          <div className="flex flex-col">
            <span className="text-[14px] font-semibold leading-[21px] text-encre">
              {article.author}
            </span>
            <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
              {article.authorRole} · {article.dateShort} · {article.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Visuel principal (1316 x 620, r:32px — Figma 72:16606, sans ombre) */}
      <div
        className={`relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-[24px] md:h-[420px] desktop:h-[620px] desktop:rounded-[32px] ${
          heroVisual.isPhoto ? "bg-surface" : "bg-blanc p-[32px]"
        }`}
      >
        {heroVisual.isPhoto ? (
          <Image
            src={heroVisual.src}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 1512px) 100vw, 1316px"
            className="object-cover"
          />
        ) : (
          <div className="relative h-[220px] w-[220px] md:h-[340px] md:w-[340px] desktop:h-[440px] desktop:w-[440px]">
            <Image
              src={heroVisual.src}
              alt={article.title}
              fill
              priority
              sizes="440px"
              className="object-contain"
            />
          </div>
        )}
      </div>

      {/* Contenu article (760px centre — Figma 72:16607) */}
      <article className="flex w-full max-w-[760px] flex-col gap-[22px]">
        {article.introParagraphs.map((para, idx) => (
          <p
            key={idx}
            className="text-[16px] font-light leading-[26px] text-encre-80 desktop:text-[20px] desktop:leading-[30px]"
          >
            {para}
          </p>
        ))}

        <h2 className="pt-2 text-[26px] font-light leading-[32px] text-encre desktop:text-[32px] desktop:leading-[38.4px]">
          {article.sectionTitle}
        </h2>

        <ul className="flex flex-col gap-[16px]">
          {article.bulletPoints.map((point) => (
            <li key={point} className="flex items-start gap-[12px]">
              <CheckIcon size={18} className="mt-1.5 shrink-0 text-encre" />
              <span className="text-[16px] font-light leading-[26px] text-encre-80 desktop:text-[20px] desktop:leading-[30px]">
                {point}
              </span>
            </li>
          ))}
        </ul>

        {/* Citation — Figma 72:16623 (border-left 3px #222222, pad:24/32, fond transparent) */}
        <blockquote className="flex flex-col gap-[12px] border-l-[3px] border-encre px-[24px] py-[24px] desktop:px-[32px]">
          <p className="text-[20px] font-normal leading-[28px] text-encre desktop:text-[24px] desktop:leading-[31.2px]">
            {article.quote}
          </p>
          <footer className="text-[14px] font-normal leading-[21px] text-encre-70">
            {article.quoteAuthor}
          </footer>
        </blockquote>

        <p className="text-[16px] font-light leading-[26px] text-encre-80 desktop:text-[20px] desktop:leading-[30px]">
          {article.closingParagraph}
        </p>

        {/* Partager — Figma 72:16627 */}
        <div className="flex items-center gap-[12px] pt-2">
          <span className="text-[14px] font-semibold leading-[21px] text-encre">
            Partager
          </span>
          <a
            href="https://facebook.com/asukaspirit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Partager sur Facebook"
            className="flex h-[36px] w-[36px] items-center justify-center rounded-[12px] bg-blanc text-encre transition-colors hover:bg-surface"
          >
            <FacebookIcon size={16} />
          </a>
          <a
            href="https://linkedin.com/company/asuka-spirit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Partager sur LinkedIn"
            className="flex h-[36px] w-[36px] items-center justify-center rounded-[12px] bg-blanc text-encre transition-colors hover:bg-surface"
          >
            <LinkedInIcon size={16} />
          </a>
          <a
            href="https://wa.me/?text=Asuka%20Spirit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Partager sur WhatsApp"
            className="flex h-[36px] w-[36px] items-center justify-center rounded-[12px] bg-blanc text-encre transition-colors hover:bg-surface"
          >
            <WhatsAppIcon size={16} />
          </a>
        </div>
      </article>

      {/* A lire aussi — Figma 72:16638 */}
      <section className="mt-4 flex w-full flex-col gap-[24px]">
        <h2 className="text-[28px] font-light leading-[34px] text-encre desktop:text-[32px] desktop:leading-[38.4px]">
          À lire aussi
        </h2>

        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-3 desktop:gap-[32px]">
          {related.map((item, idx) => {
            const vis = getArticleVisual(item, idx);
            return (
              <Link
                key={item.slug}
                href={`/actualites/${item.slug}`}
                className="group flex flex-col gap-[14px]"
              >
                <div
                  className={`relative flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[24px] desktop:h-[260px] ${
                    vis.isPhoto ? "bg-surface" : "bg-blanc p-[24px]"
                  }`}
                >
                  {vis.isPhoto ? (
                    <Image
                      src={vis.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1200px) 33vw, 417px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="relative h-[160px] w-[160px] transition-transform duration-300 group-hover:scale-[1.04]">
                      <Image
                        src={vis.src}
                        alt={item.title}
                        fill
                        sizes="160px"
                        className="object-contain"
                      />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-[10px]">
                  <span className="inline-flex h-[24px] items-center rounded-full bg-surface px-[12px] text-[12px] font-semibold leading-[14.4px] text-encre-70">
                    {item.badge}
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {item.dateShort}
                  </span>
                </div>

                <h3 className="text-[20px] font-semibold leading-[26px] text-encre transition-opacity group-hover:opacity-75">
                  {item.title}
                </h3>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <Suspense fallback={<main className="min-h-[600px] flex-1 bg-fond" />}>
        <ArticleContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
