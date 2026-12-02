"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";

export function TwoFactorClient() {
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(["4", "8", "2", "", "", ""]);
  const [secondsLeft, setSecondsLeft] = useState(42);
  const [trustDevice, setTrustDevice] = useState(false);
  const [error, setError] = useState("");
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  function handleChange(index: number, raw: string) {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      setDigits((prev) => prev.map((d, i) => (i === index ? "" : d)));
      return;
    }
    const next = [...digits];
    for (let offset = 0; offset < clean.length && index + offset < 6; offset++) {
      next[index + offset] = clean[offset];
    }
    setDigits(next);
    setError("");
    const nextFocus = Math.min(5, index + clean.length);
    inputRefs.current[nextFocus]?.focus();
  }

  function handleKeyDown(
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (digits.some((d) => !d)) {
      setError("Veuillez saisir les 6 chiffres du code de vérification.");
      return;
    }
    setError("");
    router.push("/espace-client");
  }

  const formattedTimer = `0:${String(secondsLeft).padStart(2, "0")}`;

  return (
    <div className="flex flex-col gap-[20px]">
      <h1 className="text-[32px] font-light leading-[38.4px] text-encre">
        Vérifions que c’est bien vous
      </h1>

      <p className="text-[16px] font-normal leading-[24px] text-encre-70">
        Nous avons envoyé un code à 6 chiffres au +229 01 •• •• 47 12.
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[20px]">
        <div className="grid grid-cols-6 gap-[8px] sm:gap-[10px]">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              aria-label={`Chiffre ${index + 1} sur 6`}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="h-[56px] w-full rounded-[12px] border border-ligne bg-blanc text-center text-[24px] font-normal leading-[31.2px] text-encre transition-colors focus:border-[1.5px] focus:border-encre focus:outline-none sm:h-[64px]"
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-[6px] text-[14px] leading-[21px]">
          <span className="font-normal text-encre-70">Pas reçu ?</span>
          {secondsLeft > 0 ? (
            <span className="font-semibold text-encre-70">
              Renvoyer le code dans {formattedTimer}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setSecondsLeft(42)}
              className="font-semibold text-encre underline hover:opacity-75"
            >
              Renvoyer le code
            </button>
          )}
        </div>

        {error && (
          <p role="alert" className="text-[13px] text-[#F73030]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex h-[42px] w-full items-center justify-center gap-[8px] rounded-[10px] bg-encre px-[20px] text-[14px] font-semibold leading-[14px] text-blanc transition-colors hover:bg-bouton-survol"
        >
          <ArrowRightIcon size={16} />
          <span>Valider et entrer</span>
        </button>

        <button
          type="button"
          role="checkbox"
          aria-checked={trustDevice}
          onClick={() => setTrustDevice((prev) => !prev)}
          className="flex items-center gap-[10px] text-left"
        >
          <span
            className={`flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[5px] transition-colors ${
              trustDevice
                ? "bg-encre text-blanc"
                : "border border-ligne bg-blanc"
            }`}
          >
            {trustDevice && <CheckIcon size={12} />}
          </span>
          <span className="text-[14px] font-normal leading-[21px] text-encre-80">
            Faire confiance à cet appareil pendant 30 jours
          </span>
        </button>
      </form>
    </div>
  );
}
