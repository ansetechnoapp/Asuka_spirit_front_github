"use client";

import { useState } from "react";

const faq = [
  {
    question: "Quels sont les délais de livraison ?",
    answer:
      "Les commandes sont préparées sous 24 à 48 heures ouvrées et livrées sous 2 à 5 jours ouvrés selon votre zone.",
  },
  {
    question: "Les ordinateurs sont-ils garantis ?",
    answer:
      "Oui, tous nos produits bénéficient d'une garantie constructeur de 2 ans pièces et main d'œuvre. Nous proposons également des extensions de garantie jusqu'à 3 ans.",
  },
  {
    question: "Puis-je tester les produits avant d'acheter ?",
    answer:
      "Oui, vous pouvez découvrir et essayer nos gammes directement dans notre showroom ASUKA sur rendez-vous.",
  },
  {
    question: "Est-ce que Windows est déjà installé ?",
    answer:
      "Oui, nos ordinateurs portables et stations de bureau sont livrés prêts à l’emploi avec un système d’exploitation préinstallé et activé.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState(1);

  return (
    <section
      id="faq"
      className="relative -mt-px px-[24px] py-[48px] text-white md:px-[40px] md:py-[64px] xl:px-0 xl:pb-[148px] xl:pt-[126px]"
      style={{
        background: "linear-gradient(180deg, #090909 0%, #211E1E 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[520px] md:max-w-[740px] xl:max-w-[852px]">
        <h2 className="text-center text-[40px] font-light leading-[1.05] tracking-normal text-white md:text-[64px] xl:text-[clamp(44px,6.35vw,96px)] xl:leading-[1.03] xl:tracking-[-0.01em]">
          FOIRE AUX
          <br />
          QUESTIONS
        </h2>

        <div className="mt-[12px] space-y-[12px] xl:mt-[50px] xl:space-y-[23px]">
          {faq.map((item, index) => {
            const isOpen = open === index;

            return (
              <div
                key={item.question}
                className={`rounded-[12px] xl:rounded-[11px] transition-colors ${
                  isOpen
                    ? "bg-white text-[#222222]"
                    : "bg-white/[0.06] text-white xl:bg-[#222222]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className={`flex w-full items-center justify-between gap-[12px] px-[18px] text-left text-[14px] font-semibold leading-[1.5] focus-visible:outline-2 focus-visible:outline-offset-2 xl:px-[25px] xl:text-[20px] xl:font-bold xl:leading-[1.2] ${
                    isOpen
                      ? "pb-[10px] pt-[18px] focus-visible:outline-[#222222] xl:pb-[19px] xl:pt-[25px]"
                      : "py-[18px] focus-visible:outline-white xl:h-[74px] xl:py-0"
                  }`}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="shrink-0">
                    {isOpen ? (
                      <svg
                        viewBox="0 0 20 20"
                        className="h-[16px] w-[16px] xl:h-[22px] xl:w-[22px]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      >
                        <path d="M4 10h12" strokeLinecap="round" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 20 20"
                        className="h-[16px] w-[16px] xl:h-[22px] xl:w-[22px]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      >
                        <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                </button>

                {isOpen && (
                  <p className="px-[18px] pb-[18px] text-[14px] font-normal leading-[1.5] text-[#222222]/70 xl:max-w-[828px] xl:px-[25px] xl:pb-[25px] xl:text-[20px] xl:leading-[1.2] xl:text-[#222222]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
