"use client";

import { useState } from "react";

const faq = [
  {
    question: "Quels sont les délais de livraison ?",
    closedIcon: "plus" as const,
    answer:
      "Les commandes sont préparées sous 24 à 48 heures ouvrées et livrées sous 2 à 5 jours ouvrés selon votre zone.",
  },
  {
    question: "Les ordinateurs sont-ils garantis ?",
    closedIcon: "plus" as const,
    answer:
      "Oui, tous nos produits bénéficient d'une garantie constructeur de 1 an pièces et main d'œuvre. Nous proposons également des extensions de garantie jusqu'à 3 ans.",
  },
  {
    question: "Puis-je tester les produits avant d'acheter ?",
    closedIcon: "chevron" as const,
    answer:
      "Oui, vous pouvez découvrir et essayer nos gammes directement dans notre showroom ASUKA sur rendez-vous.",
  },
  {
    question: "Est-ce que Windows est déjà installé ?",
    closedIcon: "chevron" as const,
    answer:
      "Oui, nos ordinateurs portables et stations de bureau sont livrés prêts à l’emploi avec un système d’exploitation préinstallé et activé.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState(1);

  return (
    <section
      id="faq"
      className="relative -mt-px px-5 pb-[84px] pt-[78px] text-white md:pb-[110px] md:pt-[96px] md:max-xl:px-[40px] xl:px-0 xl:pb-[148px] xl:pt-[126px]"
      style={{
        background: "linear-gradient(180deg, #0A0A0A 0%, #151415 55%, #201E1F 100%)",
      }}
    >
      <div className="mx-auto max-w-[852px]">
        <h2 className="text-center text-[clamp(44px,6.35vw,96px)] font-light leading-[1.03] tracking-[-0.01em] text-white">
          FOIRE AUX
          <br />
          QUESTIONS
        </h2>

        <div className="mt-[44px] space-y-[12px] md:mt-[64px] md:space-y-[18px] xl:mt-[86px] xl:space-y-[24px]">
          {faq.map((item, index) => {
            const isOpen = open === index;

            return (
              <div
                key={item.question}
                className={`rounded-[12px] transition-colors ${
                  isOpen ? "bg-white text-[#222222]" : "bg-[#222222] text-white"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className={`flex w-full items-center justify-between px-[18px] text-left text-[14px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 md:px-[24px] md:text-[16px] xl:px-[28px] ${
                    isOpen
                      ? "pb-[12px] pt-[18px] focus-visible:outline-[#222222] md:pb-[14px] md:pt-[22px] xl:pt-[24px]"
                      : "min-h-[64px] focus-visible:outline-white md:min-h-[70px] xl:h-[74px]"
                  }`}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="ml-4 shrink-0">
                    {isOpen ? (
                      <svg viewBox="0 0 20 20" className="h-[16px] w-[16px]" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="M4 10h12" strokeLinecap="round" />
                      </svg>
                    ) : item.closedIcon === "chevron" ? (
                      <svg viewBox="0 0 20 20" className="h-[16px] w-[16px]" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 20 20" className="h-[16px] w-[16px]" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                      </svg>
                    )}
                  </span>
                </button>

                {isOpen && (
                  <p className="max-w-[780px] px-[18px] pb-[20px] text-[14px] font-normal leading-[1.45] text-[#222222] md:px-[24px] md:pb-[24px] md:text-[16px] xl:px-[28px] xl:pb-[26px]">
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
