"use client";

import React, { useState } from "react";

type LegalTab = "cgv" | "cgu" | "confidentialite";

interface LegalSection {
  id: string;
  title: string;
  body: string;
}

const LEGAL_DOCS: Record<
  LegalTab,
  { heading: string; sections: LegalSection[] }
> = {
  cgv: {
    heading: "Conditions générales de vente",
    sections: [
      {
        id: "objet",
        title: "1. Objet",
        body: "Les présentes conditions encadrent les ventes de produits et services Asuka Spirit réalisées par AS World Tech sur asukaspirit.com et dans nos boutiques. Pour toute question, notre équipe reste joignable au +229 21 30 00 00 ou à contact@asukaspirit.com.",
      },
      {
        id: "prix",
        title: "2. Prix et paiement",
        body: "Les prix sont indiqués en francs CFA (XOF), toutes taxes comprises. Le paiement s’effectue par Mobile Money, carte bancaire ou via AS Pay, sous réserve d’acceptation du financement. Pour toute question, notre équipe reste joignable au +229 21 30 00 00 ou à contact@asukaspirit.com.",
      },
      {
        id: "livraison",
        title: "3. Livraison",
        body: "Les délais indiqués lors de la commande sont donnés à titre indicatif. Vous êtes informé à chaque étape et pouvez suivre votre colis depuis votre espace client. Pour toute question, notre équipe reste joignable au +229 21 30 00 00 ou à contact@asukaspirit.com.",
      },
      {
        id: "garantie",
        title: "4. Garantie",
        body: "Tout client qui acquiert nos produits bénéficie d’une garantie de deux (2) ans à compter de l’acquisition ou de la livraison. Elle couvre les défauts d’usine, hors casse ou démontage par un tiers. Pour toute question, notre équipe reste joignable au +229 21 30 00 00 ou à contact@asukaspirit.com.",
      },
      {
        id: "retractation",
        title: "5. Droit de rétractation",
        body: "Vous disposez de 14 jours pour changer d’avis, à condition que le produit soit retourné complet et dans son emballage d’origine. Pour toute question, notre équipe reste joignable au +229 21 30 00 00 ou à contact@asukaspirit.com.",
      },
      {
        id: "sav",
        title: "6. Service après-vente",
        body: "Le SAV est assuré par Docteur Asuka. Nous vous conseillons de sauvegarder vos données avant tout dépôt de matériel. Pour toute question, notre équipe reste joignable au +229 21 30 00 00 ou à contact@asukaspirit.com.",
      },
    ],
  },
  cgu: {
    heading: "Conditions générales d’utilisation",
    sections: [
      {
        id: "acces",
        title: "1. Accès au site",
        body: "L’accès au site asukaspirit.com et à l’espace client est libre. Certaines fonctionnalités (suivi d’appareils, factures, réclamations) nécessitent la création d’un compte personnel.",
      },
      {
        id: "compte",
        title: "2. Compte client",
        body: "Vous êtes responsable de la confidentialité de vos identifiants. Nous recommandons l’activation de la double authentification depuis votre espace Sécurité.",
      },
      {
        id: "propriete",
        title: "3. Propriété intellectuelle",
        body: "Les marques ASUKA SPIRIT, REVO CORP, REVO Free, SHAKA, AS WATCH, AS Pay et Docteur Asuka ainsi que les visuels du site sont la propriété exclusive d’AS World Tech.",
      },
      {
        id: "mentions",
        title: "4. Éditeur du site",
        body: "AS World Tech — Boulevard de la Marina, Haie Vive, Cotonou, Bénin. Contact : contact@asukaspirit.com · +229 21 30 00 00.",
      },
    ],
  },
  confidentialite: {
    heading: "Politique de confidentialité",
    sections: [
      {
        id: "donnees",
        title: "1. Données collectées",
        body: "Nous collectons uniquement les informations nécessaires à la livraison, à la facturation, au suivi de garantie et à l’assistance client.",
      },
      {
        id: "conservation",
        title: "2. Durée de conservation",
        body: "L’historique d’achats est conservé 10 ans (obligation légale). Les positions GPS de vos appareils sont automatiquement effacées après 30 jours.",
      },
      {
        id: "paiement-sec",
        title: "3. Paiements chiffrés",
        body: "Vos moyens de paiement sont chiffrés et traités par nos partenaires agréés FedaPay et KkiaPay. AS World Tech ne stocke aucune coordonnée bancaire en clair.",
      },
      {
        id: "droits",
        title: "4. Vos droits",
        body: "Vous pouvez exporter ou supprimer vos données à tout moment depuis la rubrique « Confidentialité » de votre espace client.",
      },
    ],
  },
};

export function LegalCgvClient() {
  const [activeTab, setActiveTab] = useState<LegalTab>("cgv");
  const doc = LEGAL_DOCS[activeTab];
  const [activeSectionId, setActiveSectionId] = useState(doc.sections[0].id);

  function switchTab(next: LegalTab) {
    setActiveTab(next);
    setActiveSectionId(LEGAL_DOCS[next].sections[0].id);
  }

  return (
    <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[32px] px-[20px] pb-[64px] pt-[24px] md:px-[40px] desktop:gap-[40px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
      {/* En-tête — Figma 72:17411 */}
      <section className="flex flex-col items-start gap-[14px]">
        <span className="inline-flex h-[26px] items-center rounded-full bg-surface px-[14px] text-[12px] font-semibold leading-[14.4px] text-encre">
          Informations légales
        </span>
        <h1 className="text-[32px] font-light leading-[38px] text-encre md:text-[48px] md:leading-[52.8px] desktop:text-[64px] desktop:leading-[67.2px]">
          {doc.heading}
        </h1>
        <p className="text-[14px] font-normal leading-[21px] text-encre-70">
          Dernière mise à jour : 1er octobre 2026
        </p>

        <div className="inline-flex w-full items-center gap-[4px] overflow-x-auto rounded-[12px] bg-surface p-[4px] sm:w-fit">
          {(
            [
              { id: "cgv", label: "CGV" },
              { id: "cgu", label: "CGU" },
              { id: "confidentialite", label: "Politique de confidentialité" },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => switchTab(tab.id)}
                className={`whitespace-nowrap rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors duration-200 ease-out ${
                  active
                    ? "bg-blanc font-semibold text-encre"
                    : "font-normal text-encre-70 hover:text-encre"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Mise en page 2 colonnes : Sommaire 320px | Texte — Figma 72:17423 */}
      <div className="grid grid-cols-1 items-start gap-[32px] desktop:grid-cols-[320px_minmax(0,1fr)] desktop:gap-[64px]">
        {/* Sommaire — Figma 72:17424 (Sommaire: SemiBold 11px uppercase ls:12%) */}
        <aside className="flex flex-col gap-[4px] rounded-[24px] bg-blanc p-[24px] desktop:sticky desktop:top-[32px]">
          <span className="mb-1 px-[12px] text-[11px] font-semibold uppercase leading-[13.2px] tracking-[0.12em] text-encre-70">
            Sommaire
          </span>
          {doc.sections.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setActiveSectionId(sec.id)}
                className={`rounded-[10px] px-[12px] py-[10px] text-[14px] leading-[21px] transition-colors ${
                  isActive
                    ? "bg-fond font-semibold text-encre"
                    : "font-normal text-encre-70 hover:bg-fond/60 hover:text-encre"
                }`}
              >
                {sec.title}
              </a>
            );
          })}
        </aside>

        {/* Contenu */}
        <div className="flex flex-col gap-[36px]">
          {doc.sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="flex scroll-mt-[40px] flex-col gap-[12px]"
            >
              <h2 className="text-[22px] font-normal leading-[31.2px] text-encre desktop:text-[24px]">
                {sec.title}
              </h2>
              <p className="text-[16px] font-normal leading-[24px] text-encre-80">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
