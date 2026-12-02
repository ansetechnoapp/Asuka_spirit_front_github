"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ToggleSwitch } from "@/components/ToggleSwitch";
import {
  ChevronRightIcon,
  GeoPinIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/Icons";
import {
  GlassesIcon,
  LaptopIcon,
  ShieldExclamationIcon,
  VolumeUpIcon,
  WatchIcon,
} from "@/components/ec/EcIcons";

interface TrackedDevice {
  id: string;
  name: string;
  shortName: string;
  image: string;
  address: string;
  lastSeen: string;
  statusLabel: string;
  pinX: string;
  pinY: string;
  icon: "laptop" | "watch" | "glasses";
}

const TRACKED_DEVICES: TrackedDevice[] = [
  {
    id: "fifa-r",
    name: "FIFA R de Kofi",
    shortName: "FIFA R",
    image: "/assets/products/fifa-r.png",
    address: "Rue 12.140, Cotonou · précision 8 m",
    lastSeen: "Cotonou · il y a 2 min",
    statusLabel: "En direct",
    pinX: "48%",
    pinY: "34%",
    icon: "laptop",
  },
  {
    id: "as-watch-1",
    name: "AS WATCH 1",
    shortName: "AS WATCH 1",
    image: "/assets/products/as-watch-1.png",
    address: "Akpakpa, Cotonou · précision 12 m",
    lastSeen: "Akpakpa · il y a 10 min",
    statusLabel: "En direct",
    pinX: "70%",
    pinY: "52%",
    icon: "watch",
  },
  {
    id: "shaka-x4",
    name: "SHAKA X4",
    shortName: "SHAKA X4",
    image: "/assets/products/shaka-x4.png",
    address: "Cadjèhoun, Cotonou · dernière position",
    lastSeen: "Cadjèhoun · hier, 18 h 40",
    statusLabel: "Hors ligne",
    pinX: "22%",
    pinY: "20%",
    icon: "glasses",
  },
];

const POSITION_HISTORY = [
  { place: "Haie Vive, Cotonou", time: "14 h 02" },
  { place: "Ganhi, Cotonou", time: "11 h 30" },
  { place: "Akpakpa, Cotonou", time: "08 h 15" },
];

export function EcLocalisationClient() {
  const [selectedId, setSelectedId] = useState("fifa-r");
  const [sharePosition, setSharePosition] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [antitheftFeedback, setAntitheftFeedback] = useState("");

  const activeDevice =
    TRACKED_DEVICES.find((d) => d.id === selectedId) ?? TRACKED_DEVICES[0];

  return (
    <>
      {/* En-tête */}
      <div className="flex flex-col gap-[8px]">
        <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
          Localiser mes appareils
        </h1>
        <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
          Retrouvez vos appareils en temps réel. En cas de perte, le mode
          antivol prend le relais.
        </p>
      </div>

      {/* Grille 2 colonnes : Carte (flex-1) | Sidebar droite (380px) */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-[minmax(0,1fr)_380px]">
        {/* Carte stylisée Cotonou — Figma 66:7219 */}
        <section
          aria-label="Carte de localisation des appareils"
          className="relative h-[460px] w-full overflow-hidden rounded-[24px] bg-[#EDF0EB] desktop:h-[640px]"
        >
          {/* Fond cartographique stylisé avec zoom */}
          <div
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: `scale(${zoom})` }}
          >
            {/* Lagune & Océan */}
            <div className="absolute -left-[12%] bottom-[12%] h-[220px] w-[65%] rounded-full bg-[#CCE0F5]" />
            <div className="absolute inset-x-0 bottom-0 h-[96px] bg-[#C2DBF2]" />

            {/* Îlots */}
            <div className="absolute left-[8%] top-[10%] h-[48px] w-[72px] rounded-[8px] bg-[#E3E5E0]" />
            <div className="absolute left-[26%] top-[14%] h-[82px] w-[108px] rounded-[8px] bg-[#E3E5E0]" />
            <div className="absolute left-[50%] top-[12%] h-[68px] w-[124px] rounded-[8px] bg-[#E3E5E0]" />
            <div className="absolute right-[8%] top-[18%] h-[78px] w-[96px] rounded-[8px] bg-[#E3E5E0]" />
            <div className="absolute left-[18%] top-[44%] h-[64px] w-[104px] rounded-[8px] bg-[#E3E5E0]" />
            <div className="absolute left-[46%] top-[48%] h-[72px] w-[128px] rounded-[8px] bg-[#E3E5E0]" />
            <div className="absolute right-[12%] top-[52%] h-[60px] w-[112px] rounded-[8px] bg-[#E3E5E0]" />

            {/* Routes */}
            <div className="absolute inset-x-0 top-[34%] h-[12px] bg-blanc" />
            <div className="absolute inset-x-0 top-[54%] h-[10px] bg-blanc" />
            <div className="absolute inset-y-0 left-[32%] w-[12px] bg-blanc" />
            <div className="absolute inset-y-0 left-[62%] w-[10px] bg-blanc" />

            {/* Libellés quartiers Cotonou */}
            <span className="absolute left-[46%] top-[41%] text-[12px] text-encre-70">
              Cotonou
            </span>
            <span className="absolute left-[76%] top-[48%] text-[12px] text-encre-70">
              Akpakpa
            </span>
            <span className="absolute left-[16%] top-[51%] text-[12px] text-encre-70">
              Cadjèhoun
            </span>
            <span className="absolute bottom-[16%] left-[8%] text-[12px] text-encre-70">
              Lagune de Cotonou
            </span>

            {/* Repères appareils */}
            {TRACKED_DEVICES.map((dev) => {
              const isSelected = dev.id === activeDevice.id;
              return (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(dev.id);
                    setAntitheftFeedback("");
                  }}
                  style={{ left: dev.pinX, top: dev.pinY }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2"
                >
                  {/* Halo */}
                  <span
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity ${
                      isSelected
                        ? "bg-[#3D6FE0]/20 opacity-100"
                        : "bg-encre/10 opacity-60 group-hover:opacity-100"
                    }`}
                  />
                  <span
                    className={`relative inline-flex h-[44px] items-center gap-[8px] rounded-full py-[6px] pl-[6px] pr-[12px] shadow-sm transition-colors ${
                      isSelected
                        ? "bg-encre text-blanc"
                        : "bg-blanc text-encre hover:bg-surface"
                    }`}
                  >
                    <span
                      className={`flex h-[32px] w-[32px] items-center justify-center rounded-[12px] ${
                        isSelected
                          ? "bg-blanc text-encre"
                          : "bg-encre text-blanc"
                      }`}
                    >
                      {dev.icon === "laptop" && <LaptopIcon size={14} />}
                      {dev.icon === "watch" && <WatchIcon size={14} />}
                      {dev.icon === "glasses" && <GlassesIcon size={14} />}
                    </span>
                    <span className="whitespace-nowrap text-[14px] font-semibold leading-[21px]">
                      {dev.shortName}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bulle info flottante haut-gauche */}
          <div className="absolute left-[16px] top-[16px] z-10 flex max-w-[calc(100%-84px)] items-center gap-[12px] rounded-[16px] bg-blanc p-[12px] shadow-sm desktop:left-[24px] desktop:top-[24px] desktop:p-[14px]">
            <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
              <Image
                src={activeDevice.image}
                alt={activeDevice.name}
                fill
                sizes="40px"
                className="object-contain p-1"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-[2px]">
              <span className="truncate text-[14px] font-semibold leading-[21px] text-encre">
                {activeDevice.name}
              </span>
              <span className="truncate text-[12px] font-normal leading-[16.8px] text-encre-70">
                {activeDevice.address}
              </span>
            </div>
            <span
              className={`hidden h-[24px] shrink-0 items-center rounded-full px-[12px] text-[12px] font-semibold sm:inline-flex ${
                activeDevice.statusLabel === "En direct"
                  ? "bg-[#E3F5EA] text-[#1E9E5A]"
                  : "bg-surface text-encre-70"
              }`}
            >
              {activeDevice.statusLabel}
            </span>
          </div>

          {/* Contrôles carte haut-droite (+ / - / recentrer) */}
          <div className="absolute right-[16px] top-[16px] z-10 flex flex-col overflow-hidden rounded-[12px] bg-blanc shadow-sm desktop:right-[24px] desktop:top-[24px]">
            <button
              type="button"
              aria-label="Zoomer"
              onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.1).toFixed(1))))}
              className="flex h-[40px] w-[40px] items-center justify-center text-encre hover:bg-fond"
            >
              <PlusIcon size={16} />
            </button>
            <button
              type="button"
              aria-label="Dézoomer"
              onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.1).toFixed(1))))}
              className="flex h-[40px] w-[40px] items-center justify-center border-y border-ligne/60 text-encre hover:bg-fond"
            >
              <MinusIcon size={16} />
            </button>
            <button
              type="button"
              aria-label="Recentrer la carte"
              onClick={() => setZoom(1)}
              className="flex h-[40px] w-[40px] items-center justify-center text-encre hover:bg-fond"
            >
              <GeoPinIcon size={16} />
            </button>
          </div>
        </section>

        {/* Colonne droite (380px) */}
        <aside className="flex flex-col gap-[24px]">
          {/* Widget / Mes appareils */}
          <section className="flex flex-col gap-[16px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Mes appareils
            </h2>
            <div className="flex flex-col gap-[8px]">
              {TRACKED_DEVICES.map((dev) => {
                const isSelected = dev.id === activeDevice.id;
                return (
                  <button
                    key={dev.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(dev.id);
                      setAntitheftFeedback("");
                    }}
                    className={`flex items-center gap-[14px] rounded-[12px] px-[12px] py-[10px] text-left transition-colors ${
                      isSelected ? "bg-fond" : "hover:bg-fond/60"
                    }`}
                  >
                    <div className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-fond">
                      <Image
                        src={dev.image}
                        alt={dev.name}
                        fill
                        sizes="38px"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                      <span className="truncate text-[14px] font-semibold leading-[21px] text-encre">
                        {dev.name}
                      </span>
                      <span className="truncate text-[12px] font-normal leading-[16.8px] text-encre-70">
                        {dev.lastSeen}
                      </span>
                    </div>
                    <ChevronRightIcon size={16} className="shrink-0 text-encre-70" />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Widget / Suivi de localisation */}
          <section className="flex flex-col gap-[18px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Suivi de localisation
            </h2>

            <div className="flex items-center justify-between gap-[12px]">
              <span className="text-[14px] font-semibold leading-[21px] text-encre">
                Partager la position de {activeDevice.shortName}
              </span>
              <ToggleSwitch
                checked={sharePosition}
                ariaLabel="Partager la position"
                onToggle={() => setSharePosition((prev) => !prev)}
              />
            </div>

            <span className="text-[11px] font-semibold uppercase tracking-wider text-encre-70">
              Historique des positions
            </span>

            <div className="flex flex-col gap-[14px]">
              {POSITION_HISTORY.map((pos) => (
                <div
                  key={pos.place}
                  className="flex items-center justify-between gap-[12px]"
                >
                  <div className="flex items-center gap-[12px]">
                    <span className="h-[8px] w-[8px] shrink-0 rounded-full bg-encre" />
                    <span className="text-[14px] font-normal leading-[21px] text-encre">
                      {pos.place}
                    </span>
                  </div>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {pos.time}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Mode antivol (bg:#FDE8E8, r:20px, p:24px) */}
          <section className="flex flex-col gap-[14px] rounded-[20px] bg-[#FDE8E8] p-[24px]">
            <div className="flex items-center gap-[10px]">
              <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-blanc text-[#F73030]">
                <ShieldExclamationIcon size={18} />
              </span>
              <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                Appareil perdu ou volé ?
              </h2>
            </div>

            <p className="text-[14px] font-normal leading-[21px] text-encre-80">
              Faites-le sonner, bloquez-le à distance ou affichez un message
              pour qu’on puisse vous le rendre.
            </p>

            <div className="grid grid-cols-2 gap-[8px]">
              <button
                type="button"
                onClick={() =>
                  setAntitheftFeedback(
                    `Signal sonore envoyé sur ${activeDevice.name}.`
                  )
                }
                className="inline-flex h-[44px] items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[14px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
              >
                <VolumeUpIcon size={16} />
                <span>Faire sonner</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setAntitheftFeedback(
                    `Mode antivol activé : ${activeDevice.name} verrouillé à distance.`
                  )
                }
                className="inline-flex h-[44px] items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[14px] text-[14px] font-semibold text-blanc transition-colors hover:bg-bouton-survol"
              >
                <LockIcon size={16} />
                <span>Bloquer</span>
              </button>
            </div>

            {antitheftFeedback && (
              <p
                role="status"
                className="rounded-[10px] bg-blanc px-3 py-2 text-[12px] font-semibold text-encre"
              >
                {antitheftFeedback}
              </p>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
