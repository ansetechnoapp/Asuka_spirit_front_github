"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  AsukaLockup,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XTwitterIcon,
} from "@/components/Icons";

const FOOTER_SECTIONS = [
  {
    title: "Articles",
    links: [
      { label: "Ordinateurs", href: "/boutique?cat=Ordinateurs" },
      { label: "Desktop", href: "/boutique/revo-corp-5" },
      { label: "Lunettes", href: "/boutique?cat=Lunettes" },
      { label: "Montres", href: "/boutique?cat=Montres" },
      { label: "Accessoires", href: "/boutique?cat=Accessoires" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Dr. Asuka", href: "/services#docteur-asuka" },
      { label: "AS Pay", href: "/as-pay" },
      { label: "AS Assur", href: "/services#assuk-assur" },
      { label: "AS Créativity", href: "/programmes" },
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

const FOOTER_LEGAL = [
  { label: "Confidentialité", href: "/cgv" },
  { label: "Mentions légales", href: "/cgv" },
  { label: "Conditions", href: "/cgv" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFeedback({
        type: "error",
        message: "Veuillez saisir une adresse e-mail valide.",
      });
      return;
    }
    setFeedback({
      type: "success",
      message: "Merci ! Votre inscription à la newsletter est enregistrée.",
    });
    setEmail("");
  }

  return (
    <footer className="w-full">
      {/* Footer Desktop (>= 1200px) — Figma Footer (I72:15393;1:151) */}
      <div className="mx-auto hidden w-full max-w-[1512px] px-10 pb-[40px] pt-0 desktop:block xl:px-[98px]">
        <div className="flex flex-col gap-[36px]">
          <div className="flex items-start justify-between gap-12 xl:gap-[100px]">
            {/* Colonne Marque (300px) */}
            <div className="flex w-[300px] shrink-0 flex-col gap-[24px]">
              <Link href="/boutique" aria-label="ASUKA SPIRIT" className="w-fit">
                <AsukaLockup className="h-[50px]" />
              </Link>
              <p className="text-[16px] font-normal leading-[19.5px] text-encre">
                Nous sommes fabricants de produits high-tech. Avec nous votre
                achat devient un engagement social, humain et environnemental
              </p>
              <div className="flex items-center gap-[24px] text-encre">
                <a
                  href="https://x.com/asukaspirit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="transition-opacity hover:opacity-70"
                >
                  <XTwitterIcon size={24} />
                </a>
                <a
                  href="https://instagram.com/asukaspirit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="transition-opacity hover:opacity-70"
                >
                  <InstagramIcon size={24} />
                </a>
                <a
                  href="https://linkedin.com/company/asuka-spirit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="transition-opacity hover:opacity-70"
                >
                  <LinkedInIcon size={24} />
                </a>
                <a
                  href="https://facebook.com/asukaspirit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="transition-opacity hover:opacity-70"
                >
                  <FacebookIcon size={24} />
                </a>
              </div>
            </div>

            {/* Zone droite : 3 colonnes de liens + Newsletter (916px, gap:14px) */}
            <div className="flex flex-1 items-start justify-between gap-[14px]">
              {FOOTER_SECTIONS.map((col) => (
                <div
                  key={col.title}
                  className="flex min-w-0 flex-1 flex-col gap-[24px]"
                >
                  <h3 className="text-[16px] font-bold leading-[19.5px] text-encre">
                    {col.title}
                  </h3>
                  <ul className="flex flex-col gap-[8px]">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-[14px] font-normal leading-[17.1px] text-encre-70 transition-colors hover:text-encre"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Newsletter Desktop (300px) */}
              <div className="flex w-[300px] shrink-0 flex-col gap-[24px]">
                <h3 className="text-[16px] font-bold leading-[19.5px] text-encre">
                  Newsletter
                </h3>
                <p className="text-[16px] font-normal leading-[19.5px] text-encre">
                  Obtenez des conseils, des mises à jour produits et des
                  informations pour travailler plus efficacement
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                  <label htmlFor="footer-email-desktop" className="sr-only">
                    E-mail
                  </label>
                  <div className="flex h-[45px] items-center justify-between gap-[8px] rounded-[12px] border border-encre bg-transparent px-[20px] py-[14px]">
                    <input
                      id="footer-email-desktop"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E-mail"
                      className="w-full bg-transparent text-[14px] leading-[17.1px] text-encre placeholder:text-[#8D8D8D] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="S'inscrire à la newsletter"
                      className="flex shrink-0 items-center justify-center text-encre transition-opacity hover:opacity-70"
                    >
                      <ArrowRightIcon size={16} />
                    </button>
                  </div>
                  {feedback && (
                    <p
                      role="status"
                      className={`text-[12px] font-semibold ${
                        feedback.type === "success"
                          ? "text-[#1E9E5A]"
                          : "text-[#F73030]"
                      }`}
                    >
                      {feedback.message}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>

          {/* Barre légale Desktop (1316x92, bg:#FFFFFF, r:24px, pad:36px) */}
          <div className="flex h-[92px] items-center justify-between rounded-[24px] bg-blanc px-[36px] py-[36px] text-[16px] font-normal leading-[19.5px] text-encre">
            <div className="flex items-center gap-[24px]">
              {FOOTER_LEGAL.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <span>© 2026 ASUKA SPIRIT</span>
          </div>
        </div>
      </div>

      {/* Footer Mobile & Tablette (< 1200px) — Figma Footer / Mobile (66:10354) */}
      <div className="flex flex-col gap-[28px] bg-blanc px-[24px] pb-[32px] pt-[40px] md:px-[40px] desktop:hidden">
        <div className="flex flex-col gap-[16px]">
          <Link href="/boutique" aria-label="ASUKA SPIRIT" className="w-fit">
            <AsukaLockup className="h-[33px]" />
          </Link>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70">
            Nous sommes fabricants de produits high-tech. Avec nous, votre achat
            devient un engagement social, humain et environnemental.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-[16px]">
          {FOOTER_SECTIONS.map((col) => (
            <div key={col.title} className="flex flex-col gap-[10px]">
              <h3 className="text-[14px] font-semibold leading-[21px] text-encre">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-[8px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[12px] font-normal leading-[16.8px] text-encre-70 hover:text-encre"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Mobile / Tablette */}
        <div className="flex flex-col gap-[10px]">
          <h3 className="text-[14px] font-semibold leading-[21px] text-encre">
            Newsletter
          </h3>
          <p className="text-[12px] font-normal leading-[16.8px] text-encre-70">
            Des conseils, les nouveautés et nos bons plans, une fois par mois.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <label htmlFor="footer-email-mobile" className="sr-only">
              Votre e-mail
            </label>
            <div className="flex h-[48px] items-center gap-[8px] rounded-[10px] border border-ligne pl-[16px] pr-[8px] focus-within:border-encre">
              <input
                id="footer-email-mobile"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre e-mail"
                className="w-full bg-transparent text-[14px] leading-[21px] text-encre placeholder:text-gris focus:outline-none"
              />
              <button
                type="submit"
                aria-label="S'inscrire"
                className="flex h-[32px] w-[32px] shrink-0 items-center justify-center text-encre"
              >
                <ArrowRightIcon size={18} />
              </button>
            </div>
            {feedback && (
              <p
                role="status"
                className={`text-[12px] font-semibold ${
                  feedback.type === "success"
                    ? "text-[#1E9E5A]"
                    : "text-[#F73030]"
                }`}
              >
                {feedback.message}
              </p>
            )}
          </form>
        </div>

        {/* Reseaux Mobile / Tablette (Instagram, LinkedIn, Facebook — conforme Figma 66:10400) */}
        <div className="flex items-center gap-[20px] text-encre">
          <a
            href="https://instagram.com/asukaspirit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon size={18} />
          </a>
          <a
            href="https://linkedin.com/company/asuka-spirit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href="https://facebook.com/asukaspirit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FacebookIcon size={18} />
          </a>
        </div>

        {/* Mentions legales Mobile / Tablette (bg:#F8F8F8, r:14px, p:16px) */}
        <div className="flex flex-col gap-[8px] rounded-[14px] bg-fond p-[16px] text-[12px] leading-[16.8px] text-encre-70">
          <div className="flex flex-wrap items-center gap-[16px]">
            {FOOTER_LEGAL.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-encre"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <span>© 2026 ASUKA SPIRIT</span>
        </div>
      </div>
    </footer>
  );
}
