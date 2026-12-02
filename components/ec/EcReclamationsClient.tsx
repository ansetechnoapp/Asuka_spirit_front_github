"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FIGMA_GRADIENTS } from "@/data/figma-assets";
import {
  CalendarEventIcon,
  CheckIcon,
  CloseIcon,
  CreditCardIcon,
  PlusIcon,
  SendIcon,
  ToolsIcon,
  TruckIcon,
} from "@/components/Icons";
import {
  BoxSeamIcon,
  ChatDotsIcon,
  CheckCircleOutlineIcon,
  MoreDotsIcon,
  PaperclipIcon,
  StarFillIcon,
  UploadIcon,
} from "@/components/ec/EcIcons";

type ClaimStatus = "en-cours" | "resolue";
type ClaimTopic = "produit" | "livraison" | "paiement" | "autre";

interface ClaimMessage {
  id: string;
  sender: "client" | "support";
  authorLabel: string;
  body: string;
  time: string;
}

interface ClaimItem {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  status: ClaimStatus;
  statusLabel: string;
  productImage: string;
  productAlt: string;
  stepIndex: number; // 0..3
  messages: ClaimMessage[];
}

const INITIAL_CLAIMS: ClaimItem[] = [
  {
    id: "REC-2026-031",
    title: "L’écran de ma FIFA R scintille",
    subtitle: "Produit · ouvert le 9 oct.",
    meta: "REC-2026-031 · Commande AS-2026-0790 · Garantie active",
    status: "en-cours",
    statusLabel: "En traitement",
    productImage: "/assets/products/fifa-r.png",
    productAlt: "FIFA R",
    stepIndex: 1,
    messages: [
      {
        id: "m-1",
        sender: "client",
        authorLabel: "Vous",
        body: "Bonjour, depuis la mise à jour d’hier l’écran de ma FIFA R scintille quand la luminosité est basse. C’est assez gênant pour travailler le soir.",
        time: "9 oct. · 18 h 12",
      },
      {
        id: "m-2",
        sender: "support",
        authorLabel: "Aïcha, support Asuka",
        body: "Bonsoir Kofi, merci pour ces détails, c’est très clair. Pouvez-vous nous envoyer une courte vidéo du problème ? On vérifie tout de suite si un correctif existe.",
        time: "9 oct. · 18 h 40",
      },
      {
        id: "m-3",
        sender: "client",
        authorLabel: "Vous",
        body: "Voilà la vidéo, merci pour la rapidité !",
        time: "10 oct. · 08 h 05",
      },
      {
        id: "m-4",
        sender: "support",
        authorLabel: "Aïcha, support Asuka",
        body: "Bien reçu. Votre appareil est sous garantie : on vous propose un échange d’écran gratuit chez Docteur Asuka, à Cotonou ou à domicile. Quel créneau vous arrange ?",
        time: "Aujourd’hui · 10 h 22",
      },
    ],
  },
  {
    id: "REC-2026-024",
    title: "Colis livré sans chargeur",
    subtitle: "Livraison · résolue le 2 oct.",
    meta: "REC-2026-024 · Commande AS-2026-0987 · Clôturée",
    status: "resolue",
    statusLabel: "Résolue",
    productImage: "/assets/products/as-watch-1.png",
    productAlt: "AS WATCH 1",
    stepIndex: 3,
    messages: [
      {
        id: "m-24-1",
        sender: "client",
        authorLabel: "Vous",
        body: "Bonjour, j’ai bien reçu mes deux AS WATCH 1 mais il manque le câble magnétique dans la seconde boîte.",
        time: "1 oct. · 11 h 15",
      },
      {
        id: "m-24-2",
        sender: "support",
        authorLabel: "Aïcha, support Asuka",
        body: "Toutes nos excuses Kofi ! Notre livreur vous dépose un câble neuf dès demain matin sans frais.",
        time: "1 oct. · 12 h 05",
      },
      {
        id: "m-24-3",
        sender: "client",
        authorLabel: "Vous",
        body: "Bien reçu aujourd’hui, merci pour la réactivité.",
        time: "2 oct. · 10 h 30",
      },
    ],
  },
  {
    id: "REC-2026-017",
    title: "Double prélèvement AS Pay",
    subtitle: "Paiement · résolue le 20 sept.",
    meta: "REC-2026-017 · Commande AS-2026-0912 · Clôturée",
    status: "resolue",
    statusLabel: "Résolue",
    productImage: "/assets/products/revo-corp-5.png",
    productAlt: "REVO CORP 5",
    stepIndex: 3,
    messages: [
      {
        id: "m-17-1",
        sender: "client",
        authorLabel: "Vous",
        body: "Bonjour, mon échéance AS Pay de 45.000 XOF a été prélevée deux fois sur MTN MoMo.",
        time: "19 sept. · 16 h 20",
      },
      {
        id: "m-17-2",
        sender: "support",
        authorLabel: "Marc, service paiements",
        body: "C’est vérifié et corrigé : le remboursement de 45.000 XOF vient d’être crédité sur votre compte MTN MoMo.",
        time: "20 sept. · 09 h 10",
      },
    ],
  },
];

const PROGRESS_STEPS = [
  "Reçue",
  "Analyse en cours",
  "Solution proposée",
  "Clôturée",
];

const TOPIC_OPTIONS: Array<{
  id: ClaimTopic;
  label: string;
}> = [
  { id: "produit", label: "Un produit" },
  { id: "livraison", label: "Une livraison" },
  { id: "paiement", label: "Un paiement" },
  { id: "autre", label: "Autre chose" },
];

const ORDER_OPTIONS = [
  "AS-2026-0790 · FIFA R",
  "AS-2026-1048 · REVO CORP 5",
  "AS-2026-0987 · AS WATCH 1 × 2",
  "AS-2026-0912 · SHAKA X4",
];

export function EcReclamationsClient() {
  const [claims, setClaims] = useState<ClaimItem[]>(INITIAL_CLAIMS);
  const [tab, setTab] = useState<"en-cours" | "resolues">("en-cours");
  const [selectedId, setSelectedId] = useState<string>("REC-2026-031");
  const [replyText, setReplyText] = useState("");
  const [notice, setNotice] = useState("");

  // Modal Nouvelle demande (Figma 66:6012)
  const [modalOpen, setModalOpen] = useState(false);
  const [topic, setTopic] = useState<ClaimTopic>("produit");
  const [selectedOrder, setSelectedOrder] = useState(ORDER_OPTIONS[0]);
  const [description, setDescription] = useState("");
  const [attachmentName, setAttachmentName] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setModalOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openCount = claims.filter((c) => c.status === "en-cours").length;
  const resolvedCount =
    5 + claims.filter((c) => c.status === "resolue").length - 2;

  const visibleClaims =
    tab === "en-cours"
      ? claims
      : claims.filter((c) => c.status === "resolue");

  const activeClaim =
    claims.find((c) => c.id === selectedId) ?? claims[0];

  function handleSendReply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    setClaims((prev) =>
      prev.map((c) =>
        c.id === activeClaim.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: "client",
                  authorLabel: "Vous",
                  body: trimmed,
                  time: "À l’instant",
                },
              ],
            }
          : c
      )
    );
    setReplyText("");
  }

  function handleCreateClaim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanDesc =
      description.trim() ||
      "Demande d’assistance concernant ma commande récente.";
    const topicLabel =
      topic === "produit"
        ? "Produit"
        : topic === "livraison"
          ? "Livraison"
          : topic === "paiement"
            ? "Paiement"
            : "Autre";
    const newId = `REC-2026-0${32 + claims.length}`;
    const newClaim: ClaimItem = {
      id: newId,
      title:
        cleanDesc.length > 44 ? `${cleanDesc.slice(0, 44)}…` : cleanDesc,
      subtitle: `${topicLabel} · ouvert aujourd’hui`,
      meta: `${newId} · Commande ${selectedOrder.split(" · ")[0]} · Garantie active`,
      status: "en-cours",
      statusLabel: "En traitement",
      productImage: "/assets/products/fifa-r.png",
      productAlt: selectedOrder,
      stepIndex: 0,
      messages: [
        {
          id: `m-new-${Date.now()}`,
          sender: "client",
          authorLabel: "Vous",
          body: cleanDesc,
          time: "Aujourd’hui · à l’instant",
        },
      ],
    };

    setClaims((prev) => [newClaim, ...prev]);
    setSelectedId(newId);
    setTab("en-cours");
    setDescription("");
    setAttachmentName("");
    setModalOpen(false);
    setNotice(`Réclamation ${newId} envoyée. Réponse estimée sous 4 h.`);
  }

  return (
    <>
      {/* En-tête de page */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Réclamations
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            Un souci avec un produit, une livraison ou un paiement ?
            Racontez-nous, on s&apos;en occupe.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-[42px] w-fit items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
        >
          <PlusIcon size={16} />
          <span>Nouvelle réclamation</span>
        </button>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* 3 KPIs */}
      <section
        aria-label="Indicateurs réclamations"
        className="grid grid-cols-1 gap-[12px] sm:grid-cols-3 desktop:gap-[20px]"
      >
        {[
          {
            label: "En cours",
            value: String(openCount).padStart(2, "0"),
            note: "Réponse moyenne en 4 h",
            icon: <ChatDotsIcon size={18} />,
          },
          {
            label: "Résolues",
            value: String(resolvedCount).padStart(2, "0"),
            note: "Merci pour votre patience",
            icon: <CheckCircleOutlineIcon size={18} />,
          },
          {
            label: "Satisfaction",
            value: "4,8/5",
            note: "Sur vos 5 dernières demandes",
            icon: <StarFillIcon size={18} />,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="shadow-figma-kpi flex flex-col gap-[14px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]"
          >
            <div className="flex items-center gap-[10px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                {kpi.icon}
              </span>
              <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                {kpi.label}
              </span>
            </div>
            <span className="text-[40px] font-light leading-[44px] text-encre">
              {kpi.value}
            </span>
            <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
              {kpi.note}
            </span>
          </div>
        ))}
      </section>

      {/* Grille 2 colonnes : 440px gauche | Fil de discussion droite */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[440px_minmax(0,1fr)]">
        {/* Colonne gauche */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Mes demandes */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Mes demandes
            </h2>

            <div className="inline-flex w-fit items-center gap-[4px] rounded-[12px] bg-surface p-[4px]">
              <button
                type="button"
                onClick={() => setTab("en-cours")}
                className={`rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                  tab === "en-cours"
                    ? "bg-blanc font-semibold text-encre"
                    : "font-normal text-encre-70 hover:text-encre"
                }`}
              >
                En cours ({openCount})
              </button>
              <button
                type="button"
                onClick={() => setTab("resolues")}
                className={`rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                  tab === "resolues"
                    ? "bg-blanc font-semibold text-encre"
                    : "font-normal text-encre-70 hover:text-encre"
                }`}
              >
                Résolues ({resolvedCount})
              </button>
            </div>

            <div className="flex flex-col gap-[16px]">
              {visibleClaims.map((claim) => {
                const isSelected = claim.id === activeClaim.id;
                return (
                  <button
                    key={claim.id}
                    type="button"
                    onClick={() => setSelectedId(claim.id)}
                    className={`flex w-full flex-col gap-[8px] rounded-[14px] p-[16px] text-left transition-colors ${
                      isSelected
                        ? "border border-encre bg-fond"
                        : "border border-ligne bg-blanc hover:border-encre"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-[8px]">
                      <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                        {claim.id}
                      </span>
                      <span
                        className={`inline-flex h-[24px] items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                          claim.status === "en-cours"
                            ? "bg-[#FCF1DC] text-[#E89A12]"
                            : "bg-[#E3F5EA] text-[#1E9E5A]"
                        }`}
                      >
                        {claim.statusLabel}
                      </span>
                    </div>
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {claim.title}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {claim.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Encart Docteur Asuka (Figma 66:5948) — Dégradé Lilas orangé */}
          <section className="shadow-figma-kpi relative flex flex-col items-start gap-[12px] overflow-hidden rounded-[20px] p-[24px] text-blanc">
            <Image
              src={FIGMA_GRADIENTS.lilasOrange}
              alt=""
              fill
              sizes="(max-width: 1200px) 100vw, 440px"
              className="pointer-events-none object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#121212]/25"
            />
            <span className="relative z-10 flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-blanc text-encre">
              <ToolsIcon size={18} />
            </span>
            <h2 className="relative z-10 text-[20px] font-semibold leading-[26px] text-blanc">
              Votre appareil a besoin d&apos;une réparation ?
            </h2>
            <p className="relative z-10 text-[14px] font-normal leading-[21px] text-blanc/95">
              Docteur Asuka répare toutes les marques, avec diagnostic gratuit
              et suivi en temps réel.
            </p>
            <button
              type="button"
              onClick={() =>
                setNotice(
                  "Demande de rendez-vous Docteur Asuka ouverte : un technicien vous propose un créneau à Cotonou."
                )
              }
              className="relative z-10 mt-1 inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
            >
              <CalendarEventIcon size={16} />
              <span>Prendre rendez-vous</span>
            </button>
          </section>
        </div>

        {/* Colonne droite : Fil de discussion */}
        <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
          {/* En-tête du fil */}
          <div className="flex flex-wrap items-center justify-between gap-[16px]">
            <div className="flex items-center gap-[16px]">
              <div className="relative flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
                <div className="relative h-[48px] w-[48px]">
                  <Image
                    src={activeClaim.productImage}
                    alt={activeClaim.productAlt}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-[4px]">
                <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                  {activeClaim.title}
                </h2>
                <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                  {activeClaim.meta}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex h-[24px] shrink-0 items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                activeClaim.status === "en-cours"
                  ? "bg-[#FCF1DC] text-[#E89A12]"
                  : "bg-[#E3F5EA] text-[#1E9E5A]"
              }`}
            >
              {activeClaim.statusLabel}
            </span>
          </div>

          {/* Barre d'avancement 4 étapes */}
          <div className="flex flex-wrap items-center justify-between gap-[12px] rounded-[14px] bg-fond p-[16px]">
            {PROGRESS_STEPS.map((label, idx) => {
              const done = idx <= activeClaim.stepIndex;
              return (
                <div key={label} className="flex items-center gap-[8px]">
                  {done ? (
                    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#1E9E5A] text-blanc">
                      <CheckIcon size={11} />
                    </span>
                  ) : (
                    <CheckCircleOutlineIcon
                      size={18}
                      className="shrink-0 text-gris"
                    />
                  )}
                  <span
                    className={`text-[14px] font-semibold leading-[21px] ${
                      done ? "text-encre" : "text-encre-70"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-[16px]">
            {activeClaim.messages.map((msg) => {
              const isClient = msg.sender === "client";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-[6px] ${
                    isClient ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[380px] rounded-[16px] px-[16px] py-[12px] text-[14px] font-normal leading-[21px] ${
                      isClient
                        ? "bg-encre text-blanc"
                        : "bg-fond text-encre"
                    }`}
                  >
                    {msg.body}
                  </div>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {msg.authorLabel} · {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Zone de réponse */}
          <form
            onSubmit={handleSendReply}
            className="flex h-[60px] items-center gap-[12px] rounded-full border border-ligne bg-fond py-[8px] pl-[12px] pr-[8px]"
          >
            <button
              type="button"
              aria-label="Joindre un fichier"
              onClick={() =>
                setNotice("Ajout de pièce jointe prêt (JPG, PNG ou MP4).")
              }
              className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-encre-70 hover:bg-surface hover:text-encre"
            >
              <PaperclipIcon size={18} />
            </button>
            <label htmlFor="claim-reply-input" className="sr-only">
              Écrire une réponse
            </label>
            <input
              id="claim-reply-input"
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Écrire une réponse…"
              className="w-full bg-transparent text-[14px] leading-[21px] text-encre placeholder:text-gris focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-[42px] shrink-0 items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
            >
              <SendIcon size={16} />
              <span>Envoyer</span>
            </button>
          </form>
        </section>
      </div>

      {/* Modal EC · Réclamations · Nouvelle demande (Figma 66:6012 — 640 x 748) */}
      {modalOpen && (
        <div
          className="animate-figma-fade fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/45 p-4 backdrop-blur-[2px]"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-new-claim-title"
        >
          <div
            className="animate-figma-dissolve shadow-figma-elevated flex max-h-[92vh] w-full max-w-[640px] flex-col gap-[24px] overflow-y-auto rounded-[24px] bg-blanc p-[24px] sm:p-[32px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* En-tête modal */}
            <div className="flex items-start justify-between gap-[12px]">
              <div className="flex flex-col gap-[4px]">
                <h2
                  id="modal-new-claim-title"
                  className="text-[24px] font-normal leading-[31.2px] text-encre"
                >
                  Nouvelle réclamation
                </h2>
                <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                  Trois petites étapes et c&apos;est envoyé. Réponse en 4 h en
                  moyenne.
                </p>
              </div>
              <button
                type="button"
                aria-label="Fermer"
                onClick={() => setModalOpen(false)}
                className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full text-encre hover:bg-fond"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <form
              onSubmit={handleCreateClaim}
              className="flex flex-col gap-[20px]"
            >
              {/* 1. C'est à propos de... */}
              <div className="flex flex-col gap-[10px]">
                <span className="text-[14px] font-semibold leading-[21px] text-encre">
                  1. C&apos;est à propos de…
                </span>
                <div className="flex flex-wrap gap-[10px]">
                  {TOPIC_OPTIONS.map((opt) => {
                    const active = topic === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTopic(opt.id)}
                        className={`inline-flex items-center gap-[8px] rounded-[12px] px-[14px] py-[10px] text-[14px] font-semibold leading-[21px] transition-colors ${
                          active
                            ? "bg-encre text-blanc"
                            : "border border-ligne bg-blanc text-encre hover:border-encre"
                        }`}
                      >
                        {opt.id === "produit" && <BoxSeamIcon size={16} />}
                        {opt.id === "livraison" && <TruckIcon size={16} />}
                        {opt.id === "paiement" && <CreditCardIcon size={16} />}
                        {opt.id === "autre" && <MoreDotsIcon size={16} />}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Commande concernée */}
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="claim-order-select"
                  className="text-[14px] font-semibold leading-[21px] text-encre"
                >
                  2. Commande concernée
                </label>
                <select
                  id="claim-order-select"
                  value={selectedOrder}
                  onChange={(e) => setSelectedOrder(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border-[1.5px] border-encre bg-blanc px-[16px] text-[16px] text-encre focus:outline-none"
                >
                  {ORDER_OPTIONS.map((ord) => (
                    <option key={ord} value={ord}>
                      {ord}
                    </option>
                  ))}
                </select>
                <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                  Retrouvée automatiquement depuis vos achats.
                </span>
              </div>

              {/* 3. Que se passe-t-il ? */}
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="claim-description"
                  className="text-[14px] font-semibold leading-[21px] text-encre"
                >
                  3. Que se passe-t-il ?
                </label>
                <textarea
                  id="claim-description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez le problème avec vos mots : quand il apparaît, ce que vous avez déjà essayé…"
                  className="min-h-[120px] w-full resize-none rounded-[10px] border border-ligne bg-blanc p-[16px] text-[14px] leading-[21px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
                />
              </div>

              {/* Pièces jointes */}
              <label className="flex cursor-pointer items-center gap-[12px] rounded-[12px] border border-ligne p-[16px] transition-colors hover:border-encre">
                <input
                  type="file"
                  accept="image/*,video/mp4"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setAttachmentName(file ? file.name : "");
                  }}
                />
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <UploadIcon size={18} />
                </span>
                <div className="flex flex-col gap-[2px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    {attachmentName || "Ajoutez une photo ou une vidéo"}
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    JPG, PNG ou MP4 · 20 Mo max
                  </span>
                </div>
              </label>

              {/* Actions modal */}
              <div className="flex items-center justify-end gap-[12px]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex h-[40px] items-center justify-center rounded-[10px] px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-fond"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="inline-flex h-[42px] items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
                >
                  <SendIcon size={16} />
                  <span>Envoyer ma réclamation</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
