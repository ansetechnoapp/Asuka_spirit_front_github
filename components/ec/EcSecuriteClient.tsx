"use client";

import React, { useState } from "react";
import { ToggleSwitch } from "@/components/ToggleSwitch";
import {
  ArrowRightIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import {
  EnvelopeIcon,
  KeyIcon,
  LaptopIcon,
  LogoutIcon,
  PowerIcon,
  ShieldLockIcon,
} from "@/components/ec/EcIcons";

interface SessionItem {
  id: string;
  device: string;
  detail: string;
  icon: "laptop" | "phone";
  current?: boolean;
}

const INITIAL_SESSIONS: SessionItem[] = [
  {
    id: "sess-1",
    device: "Chrome · Windows 11",
    detail: "Cotonou · actif maintenant",
    icon: "laptop",
    current: true,
  },
  {
    id: "sess-2",
    device: "App Asuka · Android",
    detail: "Cotonou · il y a 2 h",
    icon: "phone",
  },
  {
    id: "sess-3",
    device: "Chrome · Windows 10",
    detail: "Porto-Novo · aujourd’hui à 12 h 04",
    icon: "laptop",
  },
];

const LOGIN_HISTORY = [
  {
    id: "log-1",
    date: "12 oct. 2026 · 14 h 02",
    device: "Chrome · Windows 11",
    location: "Cotonou, Bénin",
    ip: "41.138.••.12",
    result: "Réussie",
    tone: "success" as const,
  },
  {
    id: "log-2",
    date: "12 oct. 2026 · 12 h 04",
    device: "Chrome · Windows 10",
    location: "Porto-Novo, Bénin",
    ip: "197.234.••.88",
    result: "Inhabituelle",
    tone: "warning" as const,
  },
  {
    id: "log-3",
    date: "11 oct. 2026 · 20 h 31",
    device: "App Asuka · Android",
    location: "Cotonou, Bénin",
    ip: "41.138.••.12",
    result: "Réussie",
    tone: "success" as const,
  },
  {
    id: "log-4",
    date: "8 oct. 2026 · 07 h 55",
    device: "Safari · iPhone",
    location: "Lomé, Togo",
    ip: "102.64.••.3",
    result: "Bloquée",
    tone: "danger" as const,
  },
];

export function EcSecuriteClient() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [twoFactorMethod, setTwoFactorMethod] = useState<"sms" | "app">("sms");
  const [sessions, setSessions] = useState<SessionItem[]>(INITIAL_SESSIONS);
  const [showPwdForm, setShowPwdForm] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [notice, setNotice] = useState("");

  const securityScore = twoFactorEnabled ? 100 : 78;

  function handleDisconnect(id: string, name: string) {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setNotice(`Session « ${name} » déconnectée.`);
  }

  function handleDisconnectAllOthers() {
    setSessions((prev) => prev.filter((s) => s.current));
    setNotice("Tous les autres appareils ont été déconnectés.");
  }

  function handlePasswordSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (newPassword.trim().length < 8) {
      setNotice("Le nouveau mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    setNewPassword("");
    setShowPwdForm(false);
    setNotice("Votre mot de passe a été mis à jour.");
  }

  return (
    <>
      {/* En-tête de page */}
      <div className="flex flex-col gap-[8px]">
        <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
          Sécurité du compte
        </h1>
        <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
          Votre compte protège vos commandes, vos appareils et vos paiements.
          Prenons-en soin ensemble.
        </p>
      </div>

      {notice && (
        <p role="status" className="text-[13px] font-semibold text-[#1E9E5A]">
          {notice}
        </p>
      )}

      {/* Bandeau Score de sécurité (bg:#222222, r:20px, p:28px) */}
      <section className="flex flex-col items-start justify-between gap-[24px] rounded-[20px] bg-encre p-[24px] text-blanc desktop:flex-row desktop:items-center desktop:gap-[32px] desktop:p-[28px]">
        <div className="flex shrink-0 flex-col gap-[6px]">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-blanc/80">
            Niveau de protection
          </span>
          <span className="text-[44px] font-light leading-[52.8px] text-blanc desktop:text-[48px]">
            {securityScore} %
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-[10px]">
          <h2 className="text-[20px] font-semibold leading-[26px] text-blanc">
            {twoFactorEnabled
              ? "Votre compte est entièrement protégé"
              : "Plus qu’une étape pour un compte blindé"}
          </h2>
          <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-blanc/15">
            <div
              className="h-full rounded-[3px] bg-[#1E9E5A] transition-all duration-300"
              style={{ width: `${securityScore}%` }}
            />
          </div>
          <p className="text-[14px] font-normal leading-[21px] text-blanc/90">
            Activez la double authentification : même si quelqu’un découvre
            votre mot de passe, il ne pourra pas entrer.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setTwoFactorEnabled((prev) => !prev);
            setNotice(
              !twoFactorEnabled
                ? "Double authentification activée."
                : "Double authentification désactivée."
            );
          }}
          className="inline-flex h-[44px] shrink-0 items-center gap-[8px] rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
        >
          <ShieldCheckIcon size={16} />
          <span>
            {twoFactorEnabled ? "2FA activée" : "Activer maintenant"}
          </span>
        </button>
      </section>

      {/* Grille 2 colonnes */}
      <div className="grid grid-cols-1 items-start gap-[24px] desktop:grid-cols-2">
        {/* Colonne gauche */}
        <div className="flex flex-col gap-[24px]">
          {/* Widget / Mot de passe */}
          <section className="flex flex-col gap-[12px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="mb-1 text-[20px] font-semibold leading-[26px] text-encre">
              Mot de passe
            </h2>

            <div className="flex flex-col divide-y divide-[#E9E9E9]">
              <div className="flex flex-col gap-[12px] py-[12px]">
                <div className="flex items-center gap-[14px]">
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                    <KeyIcon size={18} />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      Modifié il y a 3 mois
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      Un mot de passe long et unique, c’est la meilleure
                      défense.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPwdForm((prev) => !prev)}
                    className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-[10px] border border-encre bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface"
                  >
                    Modifier
                  </button>
                </div>

                {showPwdForm && (
                  <form
                    onSubmit={handlePasswordSubmit}
                    className="flex flex-col gap-[10px] rounded-[12px] bg-fond p-[14px] sm:flex-row"
                  >
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Nouveau mot de passe (8 car. min.)"
                      className="h-[42px] flex-1 rounded-[10px] border border-ligne bg-blanc px-[14px] text-[14px] text-encre focus:border-encre focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-[42px] rounded-[10px] bg-encre px-[18px] text-[14px] font-semibold text-blanc hover:bg-bouton-survol"
                    >
                      Valider
                    </button>
                  </form>
                )}
              </div>

              <div className="flex items-center gap-[14px] py-[12px]">
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <EnvelopeIcon size={18} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    E-mail de récupération
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    k•••••h@gmail.com · vérifié
                  </span>
                </div>
                <span className="inline-flex h-[24px] shrink-0 items-center rounded-full bg-[#E3F5EA] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#1E9E5A]">
                  Vérifié
                </span>
              </div>
            </div>
          </section>

          {/* Widget / Double authentification */}
          <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
            <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
              Double authentification
            </h2>

            <div className="flex items-center justify-between gap-[12px]">
              <span className="text-[14px] font-semibold leading-[21px] text-encre">
                Recevoir un code à chaque nouvelle connexion
              </span>
              <ToggleSwitch
                checked={twoFactorEnabled}
                ariaLabel="Recevoir un code à chaque nouvelle connexion"
                onToggle={() => setTwoFactorEnabled((prev) => !prev)}
              />
            </div>

            <div className="flex flex-col gap-[12px]">
              <button
                type="button"
                onClick={() => setTwoFactorMethod("sms")}
                className={`flex items-center gap-[14px] rounded-[14px] p-[16px] text-left transition-colors ${
                  twoFactorMethod === "sms"
                    ? "border border-encre"
                    : "border border-ligne hover:border-encre"
                }`}
              >
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <PhoneIcon size={18} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Par SMS
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    +229 01 •• •• 47 12
                  </span>
                </div>
                <span
                  className={`h-[18px] w-[18px] shrink-0 rounded-full bg-blanc ${
                    twoFactorMethod === "sms"
                      ? "border-[5px] border-encre"
                      : "border-[1.5px] border-ligne"
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => setTwoFactorMethod("app")}
                className={`flex items-center gap-[14px] rounded-[14px] p-[16px] text-left transition-colors ${
                  twoFactorMethod === "app"
                    ? "border border-encre"
                    : "border border-ligne hover:border-encre"
                }`}
              >
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                  <ShieldLockIcon size={18} />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="text-[14px] font-semibold leading-[21px] text-encre">
                    Application d’authentification
                  </span>
                  <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                    Google Authenticator, Authy…
                  </span>
                </div>
                <span
                  className={`h-[18px] w-[18px] shrink-0 rounded-full bg-blanc ${
                    twoFactorMethod === "app"
                      ? "border-[5px] border-encre"
                      : "border-[1.5px] border-ligne"
                  }`}
                />
              </button>
            </div>
          </section>
        </div>

        {/* Colonne droite : Appareils connectés à votre compte */}
        <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[24px]">
          <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
            Appareils connectés à votre compte
          </h2>

          <div className="flex flex-col divide-y divide-[#E9E9E9]">
            {sessions.map((sess) => (
              <div
                key={sess.id}
                className="flex flex-wrap items-center justify-between gap-[14px] py-[12px]"
              >
                <div className="flex items-center gap-[14px]">
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-fond text-encre">
                    {sess.icon === "laptop" ? (
                      <LaptopIcon size={18} />
                    ) : (
                      <PhoneIcon size={18} />
                    )}
                  </span>
                  <div className="flex flex-col gap-[4px]">
                    <span className="text-[14px] font-semibold leading-[21px] text-encre">
                      {sess.device}
                    </span>
                    <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                      {sess.detail}
                    </span>
                  </div>
                </div>

                {sess.current ? (
                  <span className="inline-flex h-[24px] items-center rounded-full bg-[#E3F5EA] px-[12px] text-[12px] font-semibold leading-[14.4px] text-[#1E9E5A]">
                    Cet appareil
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleDisconnect(sess.id, sess.device)}
                    className="inline-flex h-[42px] items-center gap-[8px] rounded-[10px] px-[16px] text-[14px] font-semibold leading-[14px] text-encre transition-colors hover:bg-fond"
                  >
                    <LogoutIcon size={16} />
                    <span>Déconnecter</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleDisconnectAllOthers}
            disabled={sessions.length <= 1}
            className="inline-flex h-[44px] w-full items-center justify-center gap-[8px] rounded-[10px] border border-[#F73030] bg-blanc px-[20px] text-[14px] font-semibold leading-[14px] text-[#F73030] transition-colors hover:bg-[#FDE8E8] disabled:opacity-50"
          >
            <PowerIcon size={16} className="text-encre" />
            <span>Déconnecter tous les autres appareils</span>
          </button>
        </section>
      </div>

      {/* Widget / Historique des connexions */}
      <section className="flex flex-col gap-[20px] rounded-[20px] bg-blanc p-[20px] desktop:p-[24px]">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[20px] font-semibold leading-[26px] text-encre">
            Historique des connexions
          </h2>
          <button
            type="button"
            onClick={() =>
              setNotice("Historique complet des 30 derniers jours affiché.")
            }
            className="inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[21px] text-encre-70 hover:text-encre"
          >
            <span>Tout afficher</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-fond text-[11px] font-semibold leading-[13.2px] text-encre-70">
                <th className="rounded-l-[10px] px-[16px] py-[10px]">Date</th>
                <th className="px-[16px] py-[10px]">Appareil</th>
                <th className="px-[16px] py-[10px]">Lieu</th>
                <th className="px-[16px] py-[10px]">Adresse IP</th>
                <th className="rounded-r-[10px] px-[16px] py-[10px]">
                  Résultat
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ligne/60 text-[14px] leading-[21px]">
              {LOGIN_HISTORY.map((row) => (
                <tr key={row.id}>
                  <td className="whitespace-nowrap px-[16px] py-[14px] font-semibold text-encre">
                    {row.date}
                  </td>
                  <td className="whitespace-nowrap px-[16px] py-[14px] text-encre">
                    {row.device}
                  </td>
                  <td className="whitespace-nowrap px-[16px] py-[14px] text-encre">
                    {row.location}
                  </td>
                  <td className="whitespace-nowrap px-[16px] py-[14px] text-encre">
                    {row.ip}
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <span
                      className={`inline-flex h-[24px] items-center rounded-full px-[12px] text-[12px] font-semibold leading-[14.4px] ${
                        row.tone === "success"
                          ? "bg-[#E3F5EA] text-[#1E9E5A]"
                          : row.tone === "warning"
                          ? "bg-[#FCF1DC] text-[#E89A12]"
                          : "bg-[#FDE8E8] text-[#F73030]"
                      }`}
                    >
                      {row.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
