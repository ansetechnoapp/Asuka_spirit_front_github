"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AppleIcon,
  ArrowRightIcon,
  CheckIcon,
  GoogleIcon,
} from "@/components/Icons";

function evaluatePasswordStrength(pwd: string): {
  score: number;
  label: string;
  colorClass: string;
  barClass: string;
} {
  if (!pwd) {
    return {
      score: 3,
      label: "Solide. Ajoutez un symbole pour le rendre imbattable.",
      colorClass: "text-[#1E9E5A]",
      barClass: "bg-[#1E9E5A]",
    };
  }
  let score = 0;
  if (pwd.length >= 6) score++;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (score <= 1) {
    return {
      score: 1,
      label: "Trop court. Utilisez au moins 8 caractères.",
      colorClass: "text-[#F73030]",
      barClass: "bg-[#F73030]",
    };
  }
  if (score === 2) {
    return {
      score: 2,
      label: "Moyen. Ajoutez un chiffre et une majuscule.",
      colorClass: "text-encre-70",
      barClass: "bg-encre",
    };
  }
  if (score === 3) {
    return {
      score: 3,
      label: "Solide. Ajoutez un symbole pour le rendre imbattable.",
      colorClass: "text-[#1E9E5A]",
      barClass: "bg-[#1E9E5A]",
    };
  }
  return {
    score: 4,
    label: "Excellent. Votre mot de passe est très sécurisé.",
    colorClass: "text-[#1E9E5A]",
    barClass: "bg-[#1E9E5A]",
  };
}

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const isLogin = mode === "login";

  // Champs Connexion
  const [identifier, setIdentifier] = useState("kofi.mensah@gmail.com");
  const [rememberMe, setRememberMe] = useState(true);

  // Champs Inscription
  const [firstName, setFirstName] = useState("Kofi");
  const [lastName, setLastName] = useState("Mensah");
  const [email, setEmail] = useState("kofi.mensah@gmail.com");
  const [phone, setPhone] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(true);

  // Commun
  const [password, setPassword] = useState("••••••••••");
  const [error, setError] = useState("");

  const strength = useMemo(
    () =>
      evaluatePasswordStrength(
        password === "••••••••••" ? "" : password
      ),
    [password]
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLogin) {
      if (!identifier.trim() || !password.trim()) {
        setError("Veuillez renseigner votre e-mail/téléphone et mot de passe.");
        return;
      }
    } else {
      if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()) {
        setError("Veuillez renseigner tous les champs obligatoires.");
        return;
      }
      if (!acceptTerms) {
        setError("Veuillez accepter les CGU et la politique de confidentialité.");
        return;
      }
    }
    setError("");
    router.push("/verification");
  }

  return (
    <div className="flex flex-col gap-[16px] desktop:gap-[20px]">
      {/* Titre + Sous-titre */}
      <div className="flex flex-col gap-[12px] desktop:gap-[16px]">
        <h1 className="text-[32px] font-light leading-[35.2px] text-encre desktop:leading-[38.4px]">
          {isLogin
            ? "Content de vous revoir"
            : "Créez votre compte en une minute"}
        </h1>

        {isLogin ? (
          <>
            <p className="hidden text-[16px] font-normal leading-[24px] text-encre-70 desktop:block">
              Connectez-vous pour suivre vos commandes, vos appareils et vos
              garanties.
            </p>
            <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:hidden">
              Vos commandes, appareils et garanties vous attendent.
            </p>
          </>
        ) : (
          <p className="text-[14px] font-normal leading-[21px] text-encre-70 desktop:text-[16px] desktop:leading-[24px]">
            Suivi de commande, garanties, AS Pay : tout devient plus simple.
          </p>
        )}
      </div>

      {/* Formulaire */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-[16px] desktop:gap-[20px]"
      >
        {isLogin ? (
          <>
            {/* E-mail ou téléphone */}
            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="login-identifier"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                E-mail ou téléphone
              </label>
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="kofi.mensah@gmail.com"
                className="h-[48px] w-full rounded-[10px] border-[1.5px] border-encre bg-blanc px-[16px] text-[16px] text-encre placeholder:text-gris focus:outline-none"
              />
            </div>

            {/* Mot de passe */}
            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="login-password"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                Mot de passe
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
              />
            </div>

            {/* Se souvenir de moi (Desktop) + Mot de passe oublié */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberMe}
                onClick={() => setRememberMe((prev) => !prev)}
                className="hidden items-center gap-[10px] text-left desktop:inline-flex"
              >
                <span
                  className={`flex h-[20px] w-[20px] items-center justify-center rounded-[5px] transition-colors ${
                    rememberMe
                      ? "bg-encre text-blanc"
                      : "border border-ligne bg-blanc"
                  }`}
                >
                  {rememberMe && <CheckIcon size={12} />}
                </span>
                <span className="text-[14px] font-normal leading-[21px] text-encre-80">
                  Se souvenir de moi
                </span>
              </button>

              <Link
                href="/mot-de-passe-oublie"
                className="text-[14px] font-semibold leading-[21px] text-encre hover:opacity-75"
              >
                Mot de passe oublié ?
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Prénom + Nom */}
            <div className="grid grid-cols-2 gap-[12px]">
              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="reg-firstname"
                  className="text-[14px] font-semibold leading-[21px] text-encre"
                >
                  Prénom
                </label>
                <input
                  id="reg-firstname"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label
                  htmlFor="reg-lastname"
                  className="text-[14px] font-semibold leading-[21px] text-encre"
                >
                  Nom
                </label>
                <input
                  id="reg-lastname"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre focus:border-encre focus:outline-none"
                />
              </div>
            </div>

            {/* Adresse e-mail */}
            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="reg-email"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                Adresse e-mail
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[48px] w-full rounded-[10px] border-[1.5px] border-encre bg-blanc px-[16px] text-[16px] text-encre focus:outline-none"
              />
            </div>

            {/* Téléphone */}
            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="reg-phone"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                Téléphone
              </label>
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+229 01 97 48 47 12"
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
              />
              <span className="text-[12px] font-normal leading-[16.8px] text-encre-70">
                Pour la livraison et les codes de sécurité.
              </span>
            </div>

            {/* Mot de passe + Jauge */}
            <div className="flex flex-col gap-[8px]">
              <label
                htmlFor="reg-password"
                className="text-[14px] font-semibold leading-[21px] text-encre"
              >
                Mot de passe
              </label>
              <input
                id="reg-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="h-[48px] w-full rounded-[10px] border border-ligne bg-blanc px-[16px] text-[16px] text-encre placeholder:text-gris focus:border-encre focus:outline-none"
              />
              <div className="mt-1 flex flex-col gap-[6px]">
                <div className="grid grid-cols-4 gap-[6px]">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className={`h-[4px] rounded-[2px] ${
                        step <= strength.score ? strength.barClass : "bg-ligne"
                      }`}
                    />
                  ))}
                </div>
                <span className={`text-[12px] leading-[16.8px] ${strength.colorClass}`}>
                  {strength.label}
                </span>
              </div>
            </div>

            {/* CGU */}
            <button
              type="button"
              role="checkbox"
              aria-checked={acceptTerms}
              onClick={() => setAcceptTerms((prev) => !prev)}
              className="flex items-start gap-[10px] text-left"
            >
              <span
                className={`mt-0.5 flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[5px] transition-colors ${
                  acceptTerms
                    ? "bg-encre text-blanc"
                    : "border border-ligne bg-blanc"
                }`}
              >
                {acceptTerms && <CheckIcon size={12} />}
              </span>
              <span className="text-[14px] font-normal leading-[21px] text-encre-80">
                J’accepte les CGU et la politique de confidentialité d’Asuka
                Spirit.
              </span>
            </button>
          </>
        )}

        {error && (
          <p role="alert" className="text-[13px] text-[#F73030]">
            {error}
          </p>
        )}

        {/* Bouton principal */}
        <button
          type="submit"
          className="inline-flex h-[42px] w-full items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
        >
          <ArrowRightIcon size={16} />
          <span>{isLogin ? "Se connecter" : "Créer mon compte"}</span>
        </button>
      </form>

      {/* Séparateur & Connexion sociale (Connexion uniquement, conforme Figma) */}
      {isLogin && (
        <>
          <div className="hidden items-center gap-[12px] desktop:flex">
            <span className="h-px flex-1 bg-ligne" />
            <span className="text-[14px] font-normal text-encre-70">ou</span>
            <span className="h-px flex-1 bg-ligne" />
          </div>

          <div className="grid grid-cols-2 gap-[10px] desktop:gap-[12px]">
            <button
              type="button"
              onClick={() => router.push("/verification")}
              className="inline-flex h-[44px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[10px] border border-encre bg-blanc px-[10px] text-[13px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface xl:text-[14px]"
            >
              <GoogleIcon size={16} />
              <span className="hidden desktop:inline">
                Continuer avec Google
              </span>
              <span className="desktop:hidden">Google</span>
            </button>

            <button
              type="button"
              onClick={() => router.push("/verification")}
              className="inline-flex h-[44px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[10px] border border-encre bg-blanc px-[10px] text-[13px] font-semibold leading-[14px] text-encre transition-colors hover:bg-surface xl:text-[14px]"
            >
              <AppleIcon size={16} />
              <span className="hidden desktop:inline">
                Continuer avec Apple
              </span>
              <span className="desktop:hidden">Apple</span>
            </button>
          </div>
        </>
      )}

      {/* Lien bas de page */}
      <div className="flex items-center justify-center gap-[6px] pt-1 text-[14px] leading-[21px]">
        {isLogin ? (
          <>
            <span className="font-normal text-encre-70">
              Pas encore de compte ?
            </span>
            <Link
              href="/inscription"
              className="font-semibold text-encre hover:opacity-75"
            >
              Créer un compte
            </Link>
          </>
        ) : (
          <>
            <span className="font-normal text-encre-70">Déjà client ?</span>
            <Link
              href="/connexion"
              className="font-semibold text-encre hover:opacity-75"
            >
              Se connecter
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
