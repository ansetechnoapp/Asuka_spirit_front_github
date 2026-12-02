"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GeoPinIcon,
  HeadsetIcon,
  PlusIcon,
  TruckIcon,
} from "@/components/Icons";
import { MoreDotsIcon } from "@/components/ec/EcIcons";

type DeviceFilter = "Tous" | "Ordinateurs" | "Montres" | "Lunettes";

interface DeviceItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<DeviceFilter, "Tous">;
  image: string;
  statusLabel: string;
  statusTone: "success" | "neutral" | "info";
  serial: string;
  lastActivity: string;
  warranty: string;
  battery?: number;
  inDelivery?: boolean;
}

const INITIAL_DEVICES: DeviceItem[] = [
  {
    id: "dev-fifa",
    name: "FIFA R de Kofi",
    subtitle: "Ordinateur portable",
    category: "Ordinateurs",
    image: "/assets/products/fifa-r.png",
    statusLabel: "En ligne",
    statusTone: "success",
    serial: "FR-24-88213",
    lastActivity: "Actif il y a 2 min",
    warranty: "Jusqu’au 24 oct. 2026",
    battery: 82,
  },
  {
    id: "dev-watch",
    name: "AS WATCH 1",
    subtitle: "Montre connectée",
    category: "Montres",
    image: "/assets/products/as-watch-1.png",
    statusLabel: "En ligne",
    statusTone: "success",
    serial: "AW1-25-10457",
    lastActivity: "Synchronisée il y a 10 min",
    warranty: "Jusqu’au 28 sept. 2027",
    battery: 12,
  },
  {
    id: "dev-shaka",
    name: "SHAKA X4",
    subtitle: "Lunettes connectées",
    category: "Lunettes",
    image: "/assets/products/shaka-x4.png",
    statusLabel: "Hors ligne",
    statusTone: "neutral",
    serial: "SX4-25-00981",
    lastActivity: "Vue hier à 18 h 40",
    warranty: "Jusqu’au 14 sept. 2027",
    battery: 55,
  },
  {
    id: "dev-revo",
    name: "REVO CORP 5",
    subtitle: "Ordinateur de bureau",
    category: "Ordinateurs",
    image: "/assets/products/revo-corp-5.png",
    statusLabel: "Bientôt chez vous",
    statusTone: "info",
    serial: "En attente",
    lastActivity: "Livraison prévue demain",
    warranty: "Démarre à la livraison",
    inDelivery: true,
  },
];

export function EcAppareilsClient() {
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [filter, setFilter] = useState<DeviceFilter>("Tous");
  const [notice, setNotice] = useState("");

  const filteredDevices = useMemo(
    () =>
      filter === "Tous"
        ? devices
        : devices.filter((d) => d.category === filter),
    [devices, filter]
  );

  function handleDissociate(id: string, name: string) {
    setDevices((prev) => prev.filter((d) => d.id !== id));
    setNotice(`${name} a été dissocié de votre compte.`);
  }

  return (
    <>
      {/* En-tête */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Mes appareils
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            3 appareils reliés à votre compte. Un coup d’œil suffit pour savoir
            s’ils vont bien.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setNotice(
              "Ouvrez l’application Asuka sur votre appareil et scannez le QR code affiché."
            )
          }
          className="inline-flex h-[42px] w-fit items-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
        >
          <PlusIcon size={16} />
          <span>Associer un appareil</span>
        </button>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* Segments */}
      <div className="inline-flex w-full items-center gap-[4px] overflow-x-auto rounded-[12px] bg-surface p-[4px] sm:w-fit">
        {(["Tous", "Ordinateurs", "Montres", "Lunettes"] as const).map(
          (tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`whitespace-nowrap rounded-[8px] px-[16px] py-[8px] text-[14px] leading-[21px] transition-colors ${
                  active
                    ? "bg-blanc font-semibold text-encre"
                    : "font-normal text-encre-70 hover:text-encre"
                }`}
              >
                {tab === "Tous" ? `Tous (${devices.length})` : tab}
              </button>
            );
          }
        )}
      </div>

      {/* Grille appareils (2 colonnes) */}
      <section className="grid grid-cols-1 gap-[20px] md:grid-cols-2 desktop:gap-[24px]">
        {filteredDevices.map((dev) => (
          <article
            key={dev.id}
            className="flex flex-col justify-between gap-[16px] rounded-[20px] bg-blanc p-[20px]"
          >
            <div className="flex items-start gap-[16px]">
              <div className="relative flex h-[96px] w-[96px] shrink-0 items-center justify-center rounded-[16px] bg-fond">
                <div className="relative h-[78px] w-[78px]">
                  <Image
                    src={dev.image}
                    alt={dev.name}
                    fill
                    sizes="78px"
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                <span
                  className={`inline-flex h-[24px] w-fit items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                    dev.statusTone === "success"
                      ? "bg-[#E3F5EA] text-[#1E9E5A]"
                      : dev.statusTone === "info"
                      ? "bg-[#E6EDFC] text-[#3D6FE0]"
                      : "bg-surface text-encre-70"
                  }`}
                >
                  {dev.statusLabel}
                </span>
                <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
                  {dev.name}
                </h2>
                <span className="text-[14px] font-normal leading-[21px] text-encre-70">
                  {dev.subtitle}
                </span>
              </div>

              <button
                type="button"
                aria-label={`Options pour ${dev.name}`}
                className="p-1 text-encre-70 hover:text-encre"
              >
                <MoreDotsIcon size={18} />
              </button>
            </div>

            {/* Bloc Infos */}
            <div className="flex flex-col gap-[8px] rounded-[12px] bg-fond p-[14px] text-[12px] leading-[16.8px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-encre-70">Numéro de série</span>
                <span className="text-encre">{dev.serial}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-encre-70">Dernière activité</span>
                <span className="text-encre">{dev.lastActivity}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-encre-70">Garantie</span>
                <span className="text-encre">{dev.warranty}</span>
              </div>
              {typeof dev.battery === "number" && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-encre-70">Batterie</span>
                  <div className="flex items-center gap-[8px]">
                    <div className="h-[6px] w-[120px] overflow-hidden rounded-[3px] bg-surface">
                      <div
                        className={`h-full rounded-[3px] ${
                          dev.battery <= 20 ? "bg-[#F73030]" : "bg-[#1E9E5A]"
                        }`}
                        style={{ width: `${dev.battery}%` }}
                      />
                    </div>
                    <span className="min-w-[30px] text-right text-encre">
                      {dev.battery} %
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            {dev.inDelivery ? (
              <Link
                href="/suivi"
                className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
              >
                <TruckIcon size={16} />
                <span>Suivre la livraison</span>
              </Link>
            ) : (
              <div className="flex flex-wrap items-center gap-[10px]">
                <Link
                  href="/espace-client/localisation"
                  className="inline-flex h-[44px] flex-1 items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[16px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
                >
                  <GeoPinIcon size={16} />
                  <span>Localiser</span>
                </Link>
                <Link
                  href="/espace-client/support"
                  className="inline-flex h-[44px] flex-1 items-center justify-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[16px] text-[14px] font-semibold text-encre transition-colors hover:bg-surface"
                >
                  <HeadsetIcon size={16} />
                  <span>Support</span>
                </Link>
                <button
                  type="button"
                  onClick={() => handleDissociate(dev.id, dev.name)}
                  className="inline-flex h-[40px] items-center justify-center rounded-[10px] px-[16px] text-[14px] font-semibold text-encre transition-colors hover:bg-fond"
                >
                  Dissocier
                </button>
              </div>
            )}
          </article>
        ))}
      </section>

      {/* Encart Associer un nouvel appareil */}
      <section className="flex flex-col items-center justify-center gap-[12px] rounded-[20px] border border-dashed border-gris bg-transparent p-[28px] text-center">
        <button
          type="button"
          onClick={() =>
            setNotice(
              "Scanner QR prêt : ouvrez l’app Asuka sur votre nouvel appareil."
            )
          }
          aria-label="Associer un nouvel appareil"
          className="flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-surface text-encre transition-colors hover:bg-ligne"
        >
          <PlusIcon size={20} />
        </button>
        <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
          Un nouvel appareil Asuka ?
        </h2>
        <p className="max-w-[520px] text-[14px] font-normal leading-[21px] text-encre-70">
          Allumez-le, ouvrez l’app Asuka et scannez le QR code affiché. C’est
          fait en moins d’une minute.
        </p>
      </section>
    </>
  );
}
