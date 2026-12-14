"use client";

import React, { useEffect, useRef, useState } from "react";
import { ToggleSwitch } from "@/components/ToggleSwitch";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  HouseIcon,
} from "@/components/Icons";
import {
  InfoCircleIcon,
  LaptopIcon,
  StarFillIcon,
  UploadIcon,
} from "@/components/ec/EcIcons";

interface DeliveryAddress {
  id: string;
  label: string;
  detail: string;
  icon: "home" | "work";
  isDefault: boolean;
}

const CURRENCY_OPTIONS = [
  { code: "XOF", label: "Franc CFA" },
  { code: "XAF", label: "Franc CFA (CEMAC)" },
  { code: "EUR", label: "Euro" },
  { code: "USD", label: "Dollar américain" },
  { code: "GBP", label: "Livre sterling" },
  { code: "CAD", label: "Dollar canadien" },
  { code: "CHF", label: "Franc suisse" },
  { code: "NGN", label: "Naira nigérian" },
  { code: "GHS", label: "Cedi ghanéen" },
] as const;

type CurrencyCode = (typeof CURRENCY_OPTIONS)[number]["code"];

const INITIAL_ADDRESSES: DeliveryAddress[] = [
  {
    id: "addr-home",
    label: "Domicile",
    detail:
      "Lot 1245, Haie Vive, Cotonou · près de la pharmacie Les Cocotiers",
    icon: "home",
    isDefault: true,
  },
  {
    id: "addr-work",
    label: "Bureau",
    detail: "Immeuble Kougbénou, 3e étage, Ganhi, Cotonou",
    icon: "work",
    isDefault: false,
  },
];

export function EcProfilClient() {
  const [firstName, setFirstName] = useState("Kofi");
  const [lastName, setLastName] = useState("Mensah");
  const [email, setEmail] = useState("kofi.mensah@gmail.com");
  const [phone, setPhone] = useState("+229 01 97 48 47 12");
  const [city, setCity] = useState("Cotonou, Bénin");

  const [language, setLanguage] = useState<"Français" | "English">("Français");
  const [currency, setCurrency] = useState<CurrencyCode>("XOF");
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const currencyRef = useRef<HTMLDivElement | null>(null);
  const [newsletter, setNewsletter] = useState(true);
  const [usageTips, setUsageTips] = useState(false);

  useEffect(() => {
    if (!currencyOpen) return;
    function handleOutside(e: MouseEvent) {
      if (
        currencyRef.current &&
        !currencyRef.current.contains(e.target as Node)
      ) {
        setCurrencyOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setCurrencyOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [currencyOpen]);

  const currentCurrencyLabel =
    CURRENCY_OPTIONS.find((opt) => opt.code === currency)?.label ?? currency;

  const [addresses, setAddresses] =
    useState<DeliveryAddress[]>(INITIAL_ADDRESSES);
  const [addingAddress, setAddingAddress] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState("");
  const [newAddrDetail, setNewAddrDetail] = useState("");
  const [notice, setNotice] = useState("");

  function handleSave() {
    setNotice("Vos modifications de profil ont bien été enregistrées.");
  }

  function handleReset() {
    setFirstName("Kofi");
    setLastName("Mensah");
    setEmail("kofi.mensah@gmail.com");
    setPhone("+229 01 97 48 47 12");
    setCity("Cotonou, Bénin");
    setNotice("Modifications annulées.");
  }

  function handleSetDefault(id: string) {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id }))
    );
  }

  function handleDeleteAddress(id: string) {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  function handleAddAddress(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newAddrLabel.trim() || !newAddrDetail.trim()) return;
    setAddresses((prev) => [
      ...prev,
      {
        id: `addr-${Date.now()}`,
        label: newAddrLabel.trim(),
        detail: newAddrDetail.trim(),
        icon: "home",
        isDefault: prev.length === 0,
      },
    ]);
    setNewAddrLabel("");
    setNewAddrDetail("");
    setAddingAddress(false);
    setNotice("Nouvelle adresse ajoutée.");
  }

  const initials =
    `${firstName.trim()[0] ?? "K"}${lastName.trim()[0] ?? "M"}`.toUpperCase();

  return (
    <>
      {/* En-tête de page */}
      <div className="flex flex-col justify-between gap-[16px] desktop:flex-row desktop:items-end">
        <div className="flex flex-col gap-[8px]">
          <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
            Mon profil
          </h1>
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            Vos informations restent privées. Elles servent juste à mieux vous
            livrer et vous servir.
          </p>
        </div>

        <div className="flex items-center gap-[12px]">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-[40px] items-center justify-center rounded-[10px] px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex h-[42px] items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
          >
            <CheckIcon size={16} />
            <span>Enregistrer</span>
          </button>
        </div>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* Carte Identité (bg:#FFFFFF, r:20px, p:28px) */}
      <section className="flex flex-col items-start justify-between gap-[20px] rounded-[20px] bg-blanc p-[24px] sm:flex-row sm:items-center desktop:p-[28px]">
        <div className="flex items-center gap-[20px] desktop:gap-[24px]">
          <span className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full bg-encre text-[16px] font-semibold text-blanc sm:h-[96px] sm:w-[96px]">
            {initials}
          </span>
          <div className="flex flex-col gap-[6px]">
            <h2 className="text-[22px] font-normal leading-[31.2px] text-encre sm:text-[24px]">
              {firstName} {lastName}
            </h2>
            <p className="text-[14px] font-normal leading-[21px] text-encre-70">
              Client depuis mars 2024 · 8 commandes · Cotonou
            </p>
            <span className="inline-flex h-[26px] w-fit items-center gap-[6px] rounded-full bg-fond px-[12px] text-[12px] font-semibold leading-[14.4px] text-encre">
              <StarFillIcon size={12} className="text-[#E89A12]" />
              <span>Client Premium</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setNotice("Sélection d’une nouvelle photo de profil prête.")
          }
          className="inline-flex h-[44px] shrink-0 items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
        >
          <UploadIcon size={16} />
          <span>Changer la photo</span>
        </button>
      </section>

      {/* Grille 2 colonnes */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-2">
        {/* Colonne gauche */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Informations personnelles */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Informations personnelles
            </h2>

            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="profil-firstname"
                  className="text-[14px] font-semibold leading-[21px] text-encre"
                >
                  Prénom
                </label>
                <input
                  id="profil-firstname"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="profil-lastname"
                  className="text-[14px] font-semibold leading-[21px] text-encre"
                >
                  Nom
                </label>
                <input
                  id="profil-lastname"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="profil-email"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                Adresse e-mail
              </label>
              <input
                id="profil-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
              />
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                Vérifiée. C’est ici que vous recevez vos factures.
              </span>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="profil-phone"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                Téléphone
              </label>
              <input
                id="profil-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
              />
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                Utilisé pour la livraison et les codes de sécurité.
              </span>
            </div>

            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="profil-city"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                Ville
              </label>
              <input
                id="profil-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
              />
            </div>
          </section>

          {/* Widget / Préférences */}
          <section className="flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="mb-1 text-[20px] font-semibold leading-[26px] text-encre">
              Préférences
            </h2>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              <div className="flex items-center justify-between gap-[14px] py-[12px]">
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Langue
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {language}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLanguage((prev) =>
                      prev === "Français" ? "English" : "Français"
                    )
                  }
                  className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
                >
                  <ChevronDownIcon size={16} />
                  <span>{language}</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-[14px] py-[12px]">
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Devise
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    {currentCurrencyLabel}
                  </span>
                </div>
                <div ref={currencyRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setCurrencyOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={currencyOpen}
                    aria-label="Choisir la devise"
                    className="inline-flex h-[44px] items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
                  >
                    <ChevronDownIcon
                      size={16}
                      className={`shrink-0 transition-transform duration-150 ${
                        currencyOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span>{currency}</span>
                  </button>

                  {currencyOpen && (
                    <ul
                      role="listbox"
                      aria-label="Options de devise"
                      className="animate-figma-dissolve shadow-figma-card absolute right-0 top-full z-20 mt-2 max-h-[260px] w-[230px] overflow-y-auto rounded-[12px] border border-ligne bg-blanc p-1.5"
                    >
                      {CURRENCY_OPTIONS.map((option) => (
                        <li key={option.code}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={currency === option.code}
                            onClick={() => {
                              setCurrency(option.code);
                              setCurrencyOpen(false);
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-3 py-2 text-left text-[14px] transition-colors ${
                              currency === option.code
                                ? "bg-fond font-semibold text-encre"
                                : "font-normal text-encre-70 hover:bg-fond hover:text-encre"
                            }`}
                          >
                            <span className="font-semibold text-encre">
                              {option.code}
                            </span>
                            <span className="truncate text-[12px] text-encre-70">
                              {option.label}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-[14px] py-[12px]">
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Newsletter Asuka
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Une fois par mois, que du concret
                  </span>
                </div>
                <ToggleSwitch
                  checked={newsletter}
                  ariaLabel="Newsletter Asuka"
                  onToggle={() => setNewsletter((prev) => !prev)}
                />
              </div>

              <div className="flex items-center justify-between gap-[14px] py-[12px]">
                <div className="flex flex-col gap-[4px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Conseils d’utilisation
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Astuces pour profiter de vos appareils
                  </span>
                </div>
                <ToggleSwitch
                  checked={usageTips}
                  ariaLabel="Conseils d’utilisation"
                  onToggle={() => setUsageTips((prev) => !prev)}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Colonne droite : Adresses de livraison */}
        <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Adresses de livraison
            </h2>
            <button
              type="button"
              onClick={() => setAddingAddress((prev) => !prev)}
              className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
            >
              <span>+ Ajouter une adresse</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>

          {addingAddress && (
            <form
              onSubmit={handleAddAddress}
              className="flex flex-col gap-[12px] rounded-[16px] border border-encre bg-fond p-[16px]"
            >
              <input
                type="text"
                value={newAddrLabel}
                onChange={(e) => setNewAddrLabel(e.target.value)}
                placeholder="Libellé (ex. : Maison, Atelier)"
                className="h-[44px] rounded-[10px] border border-ligne bg-blanc px-[14px] text-[14px] text-encre focus:border-encre focus:outline-none"
              />
              <input
                type="text"
                value={newAddrDetail}
                onChange={(e) => setNewAddrDetail(e.target.value)}
                placeholder="Quartier, rue et point de repère à Cotonou"
                className="h-[44px] rounded-[10px] border border-ligne bg-blanc px-[14px] text-[14px] text-encre focus:border-encre focus:outline-none"
              />
              <div className="flex justify-end gap-[8px]">
                <button
                  type="button"
                  onClick={() => setAddingAddress(false)}
                  className="h-[38px] rounded-[10px] px-[14px] text-[13px] font-semibold text-encre hover:bg-surface"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="h-[38px] rounded-[10px] bg-encre px-[16px] text-[13px] font-semibold text-blanc hover:bg-bouton-survol"
                >
                  Ajouter
                </button>
              </div>
            </form>
          )}

          <div className="flex flex-col gap-[16px]">
            {addresses.map((addr) => (
              <article
                key={addr.id}
                className={`flex flex-col gap-[10px] rounded-[16px] p-[18px] ${
                  addr.isDefault
                    ? "border border-encre"
                    : "border border-ligne"
                }`}
              >
                <div className="flex items-center justify-between gap-[10px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                      {addr.icon === "home" ? (
                        <HouseIcon size={18} />
                      ) : (
                        <LaptopIcon size={18} />
                      )}
                    </span>
                    <h3 className="text-[16px] font-semibold leading-[24px] text-encre">
                      {addr.label}
                    </h3>
                  </div>

                  {addr.isDefault && (
                    <span className="inline-flex h-[24px] items-center rounded-full bg-[#E6EDFC] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#3D6FE0]">
                      Par défaut
                    </span>
                  )}
                </div>

                <p className="text-[14px] font-normal leading-[21px] text-encre-70">
                  {addr.detail}
                </p>

                <div className="flex flex-wrap items-center gap-[16px] pt-0.5 text-[14px] font-semibold leading-[21px]">
                  <button
                    type="button"
                    onClick={() =>
                      setNotice(`Modification de l’adresse « ${addr.label} ».`)
                    }
                    className="text-encre hover:opacity-70"
                  >
                    Modifier
                  </button>
                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => handleSetDefault(addr.id)}
                      className="text-encre hover:opacity-70"
                    >
                      Définir par défaut
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="text-[#F73030] hover:opacity-70"
                  >
                    Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Encart Astuce */}
          <div className="flex items-center gap-[12px] rounded-[14px] bg-fond p-[16px]">
            <InfoCircleIcon size={18} className="shrink-0 text-encre" />
            <p className="text-[14px] font-normal leading-[21px] text-encre-80">
              Astuce : ajoutez un point de repère, nos livreurs vous trouveront
              deux fois plus vite.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
