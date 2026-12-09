"use client";

import React, { useMemo, useState } from "react";
import { ToggleSwitch } from "@/components/ToggleSwitch";
import {
  INITIAL_NOTIFICATIONS,
  type ClientNotification,
  type NotificationCategory,
} from "@/data/espace-client";
import { CheckIcon, TruckIcon } from "@/components/Icons";
import {
  BatteryIcon,
  BellIcon,
  ChatDotsIcon,
  CheckCircleOutlineIcon,
  GiftIcon,
  ShieldLockIcon,
} from "@/components/ec/EcIcons";

interface PrefRow {
  id: string;
  title: string;
  desc: string;
  email: boolean;
  sms: boolean;
  whatsapp: boolean;
}

const INITIAL_PREFS: PrefRow[] = [
  {
    id: "orders",
    title: "Commandes & livraisons",
    desc: "Confirmation, expédition, arrivée",
    email: true,
    sms: true,
    whatsapp: true,
  },
  {
    id: "security",
    title: "Sécurité",
    desc: "Connexions, mot de passe",
    email: true,
    sms: true,
    whatsapp: false,
  },
  {
    id: "devices",
    title: "Appareils",
    desc: "Batterie, localisation, antivol",
    email: false,
    sms: false,
    whatsapp: true,
  },
  {
    id: "services",
    title: "Services",
    desc: "Assurance, AS Pay, échéances",
    email: true,
    sms: false,
    whatsapp: true,
  },
  {
    id: "offers",
    title: "Offres & nouveautés",
    desc: "Promos, lancements, événements",
    email: true,
    sms: false,
    whatsapp: false,
  },
];

function NotifIcon({ notif }: { notif: ClientNotification }) {
  const toneClass =
    notif.tone === "info"
      ? "bg-[#E6EDFC] text-[#3D6FE0]"
      : notif.tone === "danger"
      ? "bg-[#FDE8E8] text-[#F73030]"
      : notif.tone === "warning"
      ? "bg-[#FCF1DC] text-[#E89A12]"
      : notif.tone === "success"
      ? "bg-[#E3F5EA] text-[#1E9E5A]"
      : "bg-fond text-encre";

  return (
    <span
      className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] ${toneClass}`}
    >
      {notif.icon === "truck" && <TruckIcon size={20} />}
      {notif.icon === "shield-lock" && <ShieldLockIcon size={20} />}
      {notif.icon === "chat" && <ChatDotsIcon size={20} />}
      {notif.icon === "battery" && <BatteryIcon size={20} />}
      {notif.icon === "check-circle" && <CheckCircleOutlineIcon size={20} />}
      {notif.icon === "gift" && <GiftIcon size={20} />}
    </span>
  );
}

export function EcNotificationsClient() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [category, setCategory] = useState<NotificationCategory>("Toutes");
  const [prefs, setPrefs] = useState(INITIAL_PREFS);
  const [quietMode, setQuietMode] = useState(true);

  const filtered = useMemo(
    () =>
      category === "Toutes"
        ? notifications
        : notifications.filter((n) => n.category === category),
    [notifications, category]
  );

  const todayList = filtered.filter((n) => n.group === "today");
  const weekList = filtered.filter((n) => n.group === "week");

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  function toggleRead(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  }

  function togglePref(id: string, channel: "email" | "sms" | "whatsapp") {
    setPrefs((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, [channel]: !row[channel] } : row
      )
    );
  }

  return (
    <>
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Notifications
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            Ce qui compte pour vous, sans le bruit. Vous choisissez ce que vous
            recevez et où.
          </p>
        </div>

        <button
          type="button"
          onClick={markAllRead}
          className="inline-flex h-[44px] w-fit items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
        >
          <CheckIcon size={16} />
          <span>Tout marquer comme lu</span>
        </button>
      </div>

      {/* Grille 2 colonnes : Liste (flex-1) | Mes préférences (400px) */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[minmax(0,1fr)_400px]">
        {/* COLONNE GAUCHE */}
        <div className="flex flex-col gap-[24px]">
          {/* Segments */}
          <div className="inline-flex w-full items-center gap-[4px] overflow-x-auto rounded-[12px] bg-surface p-[4px] desktop:w-fit">
            {(
              ["Toutes", "Commandes", "Sécurité", "Appareils", "Offres"] as const
            ).map((tab) => {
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
                  {tab === "Toutes" ? `Toutes (${notifications.length})` : tab}
                </button>
              );
            })}
          </div>

          {/* Aujourd'hui */}
          {todayList.length > 0 && (
            <section className="flex flex-col gap-[8px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
              <h2 className="mb-2 text-[20px] font-semibold leading-[26px] text-encre">
                Aujourd’hui
              </h2>
              {todayList.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() => toggleRead(notif.id)}
                  className={`flex w-full items-start gap-[16px] rounded-[12px] px-[12px] py-[14px] text-left transition-colors ${
                    notif.unread ? "bg-fond" : "bg-blanc hover:bg-fond/60"
                  }`}
                >
                  <NotifIcon notif={notif} />
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {notif.title}
                    </span>
                    <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                      {notif.body}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-[8px]">
                    <span className="whitespace-nowrap text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {notif.time}
                    </span>
                    {notif.unread && (
                      <span
                        aria-label="Non lu"
                        className="h-[10px] w-[10px] rounded-full bg-[#F73030]"
                      />
                    )}
                  </div>
                </button>
              ))}
            </section>
          )}

          {/* Cette semaine */}
          {weekList.length > 0 && (
            <section className="flex flex-col gap-[8px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
              <h2 className="mb-2 text-[20px] font-semibold leading-[26px] text-encre">
                Cette semaine
              </h2>
              {weekList.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() => toggleRead(notif.id)}
                  className="flex w-full items-start gap-[16px] rounded-[12px] px-[12px] py-[14px] text-left transition-colors hover:bg-fond/60"
                >
                  <NotifIcon notif={notif} />
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {notif.title}
                    </span>
                    <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                      {notif.body}
                    </span>
                  </div>
                  <span className="shrink-0 whitespace-nowrap text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {notif.time}
                  </span>
                </button>
              ))}
            </section>
          )}
        </div>

        {/* COLONNE DROITE : Mes préférences (400px) */}
        <aside className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
          <div className="flex flex-col gap-[6px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Mes préférences
            </h2>
            <p className="text-[14px] font-normal leading-[21px] text-encre-70">
              Choisissez où recevoir chaque type d’alerte.
            </p>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_52px_52px_52px] items-center gap-[8px] text-center text-[12px] font-normal text-encre-70">
            <span />
            <span>E-mail</span>
            <span>SMS</span>
            <span>WhatsApp</span>
          </div>

          <div className="flex flex-col divide-y divide-ligne/70">
            {prefs.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[minmax(0,1fr)_52px_52px_52px] items-center gap-[8px] py-[12px]"
              >
                <div className="flex flex-col gap-[2px] pr-1">
                  <span className="text-[14px] font-semibold leading-[20px] text-encre">
                    {row.title}
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {row.desc}
                  </span>
                </div>
                {(["email", "sms", "whatsapp"] as const).map((ch) => {
                  const enabled = row[ch];
                  return (
                    <div key={ch} className="flex justify-center">
                      <ToggleSwitch
                        checked={enabled}
                        ariaLabel={`${row.title} par ${ch}`}
                        onToggle={() => togglePref(row.id, ch)}
                      />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Mode calme */}
          <div className="flex items-center gap-[12px] rounded-[14px] bg-fond p-[16px]">
            <BellIcon size={18} className="shrink-0 text-encre" />
            <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <span className="text-[14px] font-semibold leading-[21px] text-encre">
                Mode calme
              </span>
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                Pas d’alerte entre 22 h et 7 h, sauf sécurité
              </span>
            </div>
            <ToggleSwitch
              checked={quietMode}
              ariaLabel="Activer le mode calme"
              onToggle={() => setQuietMode((prev) => !prev)}
            />
          </div>
        </aside>
      </div>
    </>
  );
}
