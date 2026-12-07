"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

type FooterLink = {
  label: string;
  href?: string;
};

const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Articles",
    links: [
      { label: "Ordinateurs", href: "#ordinateurs" },
      { label: "Desktop", href: "#moniteurs" },
      { label: "Lunettes", href: "#lunettes" },
      { label: "Montres", href: "#montres" },
      { label: "Accessoires", href: "#produits" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Dr. Asuka", href: "#services" },
      { label: "AS Pay" },
      { label: "AS Assur" },
      { label: "AS Créativity" },
      { label: "AS Créativity" },
    ],
  },
  {
    title: "Autres",
    links: [
      { label: "Inscription" },
      { label: "Connexion" },
      { label: "Contact", href: "#cta" },
      { label: "AS for business" },
      { label: "AS tech for kids" },
    ],
  },
];

const socialNetworks = [
  { name: "X", href: "#footer" },
  { name: "Instagram", href: "#footer" },
  { name: "LinkedIn", href: "#footer" },
  { name: "Facebook", href: "#footer" },
] as const;

const legalLinks = [
  { label: "Confidentialité", href: "#footer" },
  { label: "Mentions légales", href: "#footer" },
  { label: "Conditions", href: "#footer" },
] as const;

function SocialIcon({ name }: { name: (typeof socialNetworks)[number]["name"] }) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" className="h-[21px] w-[21px]" fill="currentColor" aria-hidden="true">
        <path d="M5.4 8.9H2.2V21h3.2V8.9ZM3.8 3.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM21.6 13.7c0-3.4-1.8-5.1-4.4-5.1-2 0-2.9 1.1-3.4 1.9V8.9h-3.2V21h3.2v-6.5c0-1.7.3-3.3 2.4-3.3 2 0 2.1 1.9 2.1 3.4V21h3.3v-7.3Z" />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
        <path d="M14.2 21v-8.1h2.7l.4-3.1h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H8v3.1h2.8V21h3.4Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" fill="currentColor" aria-hidden="true">
      <path d="M18.9 1.8h3.3l-7.2 8.2 8.5 11.2h-6.6l-5.2-6.8-5.9 6.8H2.5l7.7-8.8L2 1.8h6.8l4.7 6.2 5.4-6.2Zm-1.2 17.5h1.8L7.4 3.6H5.5l12.2 15.7Z" />
    </svg>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState<{ type: "error" | "status"; text: string } | null>(null);
  const emailInput = useRef<HTMLInputElement>(null);

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim()) {
      setFeedback({ type: "error", text: "Veuillez saisir votre adresse e-mail." });
      return;
    }

    if (!emailInput.current?.checkValidity()) {
      setFeedback({ type: "error", text: "Veuillez saisir une adresse e-mail valide." });
      return;
    }

    setEmail("");
    setFeedback({
      type: "status",
      text: "Démo fonctionnelle : aucune inscription n’a été enregistrée. Le service newsletter n’est pas encore connecté.",
    });
  }

  return (
    <footer id="footer" className="bg-[#F8F8F8] px-5 pb-[38px] pt-0 text-[#222222] md:px-8 md:max-xl:px-[40px] xl:px-0">
      <div className="mx-auto max-w-[1316px]">
        <section
          aria-label="Informations sur la garantie"
          className="space-y-[20px] border-b border-[#D9D9D9] pb-[44px] text-[13.5px] font-normal leading-[1.45] text-[#222222] md:space-y-[22px] md:pb-[40px] md:text-[16px] md:max-xl:!text-[12.5px] md:max-xl:!space-y-[12px]"
        >
          <p>
            Tout Client qui acquiert nos produits bénéficie de plein droit d&apos;une garantie de deux (2) années. Elle prend effet à compter du jour de l&apos;acquisition ou de livraison du produit et prend fin à compter du lendemain des deux (2) années couvertes par ladite garantie.
          </p>
          <p>
            Le Client ne bénéficie de la garantie que si le dégât est lié à un défaut d&apos;usine. Elle ne s&apos;applique donc pas lorsque le produit est endommagé de quelque manière ou démonté par le Client lui-même ou par un tiers. A cet effet, une vérification sera effectuée par notre équipe pour déterminer si le produit sera pris en charge ou non par notre service après-vente.
          </p>
          <p>
            On entend par défaut d&apos;usine, une panne fonctionnelle observée à l&apos;intérieur du produit, un défaut de fabrication ou un défaut visible de l&apos;extérieur.
          </p>
          <p>
            AS WORLD TECH conseille au Client de procéder à la sauvegarde de ses données s&apos;il a déjà utilisé le produit. La société AS WORLD TECH ne sera tenue responsable de la perte des données d&apos;une quelconque manière. Le Client est tenu de rapporter tous les accessoires du produit à réparer et devra, en outre, remplir la fiche de dépôt du matériel qu&apos;il confie au Service après Vente de AS WORLD TECH.
          </p>
        </section>

        <div className="mt-[44px] grid grid-cols-1 gap-x-8 gap-y-10 md:mt-[96px] lg:grid-cols-[1.8fr_2.9fr_1.5fr] lg:gap-x-10 md:max-xl:!mt-[48px] md:max-xl:!grid-cols-1">
          <div>
            <Link
              href="/"
              aria-label="ASUKA SPIRIT — accueil"
              className="inline-flex flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222]"
            >
              <Image
                src="/images/brand/marque-seule.svg"
                alt=""
                width={180}
                height={61}
                className="h-[34px] w-[100px]"
              />
            </Link>
            <p className="mt-[22px] max-w-[300px] text-[14px] font-normal leading-[1.45] text-[#222222]">
              Nous sommes fabricants de produits high-tech. Avec nous votre achat devient un engagement social, humain et environnemental
            </p>
            <ul
              aria-label="Réseaux sociaux ; liens temporaires à compléter"
              className="mt-[26px] hidden items-center gap-[26px] lg:flex"
            >
              {socialNetworks.map((network) => (
                <li key={network.name}>
                  <a
                    href={network.href}
                    aria-label={`Suivre ASUKA sur ${network.name} — lien à compléter`}
                    className="inline-flex rounded-sm p-1 text-[#222222] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                  >
                    <SocialIcon name={network.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-8">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={`Liens ${column.title.toLowerCase()}`}>
                <h2 className="mb-[16px] text-[15px] font-semibold text-[#222222] sm:mb-[20px] sm:text-[16px]">{column.title}</h2>
                <ul className="space-y-[10px] text-[13px] font-normal text-[#767676] sm:text-[14px]">
                  {column.links.map((link, index) => (
                    <li key={`${link.label}-${index}`}>
                      {link.href ? (
                        <a
                          href={link.href}
                          className="rounded-sm transition-colors hover:text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <span>{link.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div>
            <h2 className="mb-[16px] text-[16px] font-semibold text-[#222222] sm:mb-[20px]">Newsletter</h2>
            <p className="mb-[20px] max-w-[290px] text-[14px] font-normal leading-[1.45] text-[#222222] sm:mb-[22px]">
              Obtenez des conseils, des mises à jour produits et des informations pour travailler plus efficacement
            </p>
            <form noValidate onSubmit={handleNewsletterSubmit} className="max-w-[340px] lg:max-w-[300px]">
              <label htmlFor="newsletter-email" className="sr-only">
                Adresse e-mail
              </label>
              <div
                className={`flex h-[56px] items-center rounded-[12px] border px-5 transition-colors focus-within:bg-white ${
                  feedback?.type === "error"
                    ? "border-[#F73030] focus-within:ring-2 focus-within:ring-[#F73030]"
                    : "border-[#222222] focus-within:ring-2 focus-within:ring-[#222222] focus-within:ring-offset-2"
                }`}
              >
                <input
                  ref={emailInput}
                  id="newsletter-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="E-mail"
                  value={email}
                  aria-invalid={feedback?.type === "error"}
                  aria-describedby={feedback ? "newsletter-feedback" : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setFeedback(null);
                  }}
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-[#222222] outline-none placeholder:text-[#767676]"
                />
                <button
                  type="submit"
                  aria-label="Tester le formulaire newsletter"
                  className="ml-3 cursor-pointer rounded-sm p-1 text-[#222222] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              {feedback && (
                <p
                  id="newsletter-feedback"
                  role={feedback.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`mt-2 text-[12px] leading-4 ${
                    feedback.type === "error" ? "text-[#F73030]" : "text-[#1E9E5A]"
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </form>

            <ul
              aria-label="Réseaux sociaux ; liens temporaires à compléter"
              className="mt-[26px] flex items-center gap-[26px] lg:hidden"
            >
              {socialNetworks.map((network) => (
                <li key={network.name}>
                  <a
                    href={network.href}
                    aria-label={`Suivre ASUKA sur ${network.name} — lien à compléter`}
                    className="inline-flex rounded-sm p-1 text-[#222222] transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                  >
                    <SocialIcon name={network.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[52px] flex min-h-[92px] flex-col gap-4 rounded-[24px] bg-white px-6 py-5 text-[13px] text-[#222222] sm:flex-row sm:items-center sm:justify-between md:mt-[38px] md:px-[42px] md:text-[14px]">
          <nav aria-label="Informations légales">
            <ul className="flex flex-wrap gap-x-[24px] gap-y-2 md:gap-x-[30px]">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-label={`${link.label} — URL à compléter`}
                    className="rounded-sm underline underline-offset-4 transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span>© 2026 ASUKA SPIRIT</span>
        </div>
      </div>
    </footer>
  );
}
