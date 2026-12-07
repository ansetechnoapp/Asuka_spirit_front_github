"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, CheckCircleIcon, SendIcon } from "@/components/Icons";

export function ForgotPasswordClient() {
  const [identifier, setIdentifier] = useState("kofi.mensah@gmail.com");
  const [sent, setSent] = useState(true);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!identifier.trim()) return;
    setSent(true);
  }

  return (
    <div className="flex flex-col gap-[20px]">
      <Link
        href="/connexion"
        className="inline-flex w-fit items-center gap-[8px] text-[14px] font-semibold leading-[21px] text-encre transition-opacity hover:opacity-70"
      >
        <ArrowLeftIcon size={16} />
        <span>Retour à la connexion</span>
      </Link>

      <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
        Pas de panique, ça arrive à tout le monde
      </h1>

      <p className="text-[16px] font-normal leading-[24px] text-encre-70">
        Indiquez votre e-mail ou votre numéro. On vous envoie un lien pour
        choisir un nouveau mot de passe.
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[20px]">
        <div className="flex flex-col gap-[8px]">
          <label
            htmlFor="forgot-identifier"
            className="text-[14px] font-semibold leading-[21px] text-encre"
          >
            E-mail ou téléphone
          </label>
          <input
            id="forgot-identifier"
            type="text"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (sent) setSent(false);
            }}
            className="h-[48px] w-full rounded-[10px] border-[1.5px] border-encre bg-blanc px-[16px] text-[16px] text-encre focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex h-[42px] w-full items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors duration-150 ease-out hover:bg-bouton-survol"
        >
          <SendIcon size={16} />
          <span>Recevoir le lien</span>
        </button>
      </form>

      {sent && (
        <div
          role="status"
          className="flex items-center gap-[12px] rounded-[14px] bg-[#E3F5EA] p-[16px]"
        >
          <CheckCircleIcon
            size={18}
            className="shrink-0 text-[#1E9E5A]"
          />
          <p className="text-[14px] font-normal leading-[21px] text-encre-80">
            C’est parti ! Si un compte existe, le lien arrive dans quelques
            secondes. Pensez à vérifier vos spams.
          </p>
        </div>
      )}
    </div>
  );
}
