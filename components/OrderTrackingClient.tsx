"use client";

import React, { useState } from "react";
import { useCart } from "@/components/CartProvider";
import {
  CalendarEventIcon,
  CheckIcon,
  ChevronRightIcon,
  GeoPinIcon,
  HeadsetIcon,
  MinusIcon,
  PhoneIcon,
  SearchIcon,
  WhatsAppIcon,
} from "@/components/Icons";

const TIMELINE_STEPS = [
  {
    title: "Commande confirmée",
    subtitle: "Aujourd’hui · 14 h 02",
    done: true,
  },
  {
    title: "Préparée par notre équipe",
    subtitle: "Aujourd’hui · 15 h 10",
    done: true,
  },
  {
    title: "Remise au livreur",
    subtitle: "Aujourd’hui · 16 h 25",
    done: true,
  },
  {
    title: "En chemin vers Haie Vive",
    subtitle: "Demain, à partir de 9 h",
    done: false,
  },
  {
    title: "Livrée",
    subtitle: "On croise les doigts pour vous",
    done: false,
  },
];

export function OrderTrackingClient() {
  const { lastOrder } = useCart();
  const [orderNumber, setOrderNumber] = useState(lastOrder.orderNumber);
  const [contact, setContact] = useState(lastOrder.customerEmail);
  const [activeOrder, setActiveOrder] = useState(lastOrder.orderNumber);
  const [actionMessage, setActionMessage] = useState("");

  function handleTrack(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!orderNumber.trim()) return;
    setActiveOrder(orderNumber.trim());
    setActionMessage("");
  }

  return (
    <div className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col gap-[32px] px-[20px] pb-[80px] pt-[32px] md:px-[40px] desktop:pt-[40px] xl:px-[98px]">
      <h1 className="text-[32px] font-light leading-[38px] text-encre md:text-[48px] md:leading-[52.8px]">
        Où en est ma commande ?
      </h1>

      {/* Barre de recherche commande */}
      <form
        onSubmit={handleTrack}
        className="flex flex-col gap-[12px] md:flex-row md:items-end"
      >
        <div className="flex flex-1 flex-col gap-[8px]">
          <label
            htmlFor="track-order-number"
            className="text-[14px] font-semibold leading-[21px] text-encre"
          >
            N° de commande
          </label>
          <input
            id="track-order-number"
            type="text"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
          />
        </div>

        <div className="flex flex-1 flex-col gap-[8px]">
          <label
            htmlFor="track-contact"
            className="text-[14px] font-semibold leading-[21px] text-encre"
          >
            E-mail ou téléphone
          </label>
          <input
            id="track-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-[48px] shrink-0 items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol md:h-[48px]"
        >
          <SearchIcon size={16} />
          <span>Suivre</span>
        </button>
      </form>

      {/* Grille 2 colonnes : Chronologie (872px) | Livreur + Un imprévu ? (420px) */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[minmax(0,1fr)_420px]">
        {/* Chronologie */}
        <section className="flex flex-col rounded-[24px] bg-blanc p-[24px] desktop:p-[28px]">
          <div className="flex flex-wrap items-start justify-between gap-[12px]">
            <div className="flex flex-col gap-[4px]">
              <h2 className="text-[20px] font-normal leading-[28px] text-encre desktop:text-[24px] desktop:leading-[31.2px]">
                Arrivée prévue demain, 9 h à 12 h
              </h2>
              <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                Commande {activeOrder} · {lastOrder.itemCount} articles ·{" "}
                {lastOrder.deliveryLabel}
              </p>
            </div>

            <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] py-[5px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
              En route
            </span>
          </div>

          <div className="mt-[24px] flex flex-col">
            {TIMELINE_STEPS.map((step, idx) => {
              const isLast = idx === TIMELINE_STEPS.length - 1;
              const nextDone = !isLast && TIMELINE_STEPS[idx + 1].done;

              return (
                <div key={step.title} className="flex items-start gap-[16px]">
                  <div className="flex flex-col items-center">
                    <span
                      className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full ${
                        step.done
                          ? "bg-encre text-blanc"
                          : "bg-surface text-gris"
                      }`}
                    >
                      {step.done ? (
                        <CheckIcon size={14} />
                      ) : (
                        <MinusIcon size={12} />
                      )}
                    </span>
                    {!isLast && (
                      <span
                        className={`h-[40px] w-[2px] ${
                          step.done && nextDone ? "bg-encre" : "bg-ligne"
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex flex-col gap-[2px] pt-[3px]">
                    <span
                      className={`text-[16px] font-semibold leading-[24px] ${
                        step.done ? "text-encre" : "text-encre-70"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {step.subtitle}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Colonne droite */}
        <aside className="flex flex-col gap-[24px]">
          {/* Carte Livreur */}
          <div className="flex flex-col gap-[14px] rounded-[24px] bg-encre p-[24px] text-blanc">
            <div className="flex items-center gap-[12px]">
              <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-blanc text-[16px] font-semibold text-encre">
                RA
              </span>
              <div className="flex flex-col gap-[2px]">
                <h2 className="text-[16px] font-semibold leading-[24px] text-blanc">
                  Rodrigue, votre livreur
                </h2>
                <p className="text-[12px] font-normal leading-[16.8px] text-blanc/70">
                  4,9/5 · 1.200 livraisons
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-[10px]">
              <a
                href="tel:+2290197484712"
                className="inline-flex h-[44px] items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[16px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
              >
                <PhoneIcon size={16} />
                <span>Appeler</span>
              </a>
              <a
                href="https://wa.me/2290197484712"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[44px] items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[16px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Widget Un imprévu ? */}
          <div className="flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Un imprévu ?
            </h2>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              {[
                {
                  label: "Changer le créneau",
                  icon: <CalendarEventIcon size={18} />,
                  msg: "Notre équipe logistique vous contactera pour convenir d’un nouveau créneau.",
                },
                {
                  label: "Modifier l’adresse",
                  icon: <GeoPinIcon size={18} />,
                  msg: "Vous pouvez mettre à jour votre adresse de livraison avant le départ du livreur.",
                },
                {
                  label: "Contacter le support",
                  icon: <HeadsetIcon size={18} />,
                  msg: "Un conseiller Dr. Asuka est disponible 7j/7 pour vous aider.",
                },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActionMessage(item.msg)}
                  className="flex items-center justify-between gap-[14px] py-[12px] text-left transition-opacity hover:opacity-75"
                >
                  <div className="flex items-center gap-[14px]">
                    <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                      {item.icon}
                    </span>
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {item.label}
                    </span>
                  </div>
                  <ChevronRightIcon size={16} className="text-encre-70" />
                </button>
              ))}
            </div>

            {actionMessage && (
              <p
                role="status"
                className="rounded-[12px] bg-fond p-3 text-[13px] leading-[19px] text-encre-70"
              >
                {actionMessage}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
