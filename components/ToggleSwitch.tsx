"use client";

import React from "react";

interface ToggleSwitchProps {
  checked: boolean;
  onToggle: () => void;
  ariaLabel: string;
}

/**
 * Interrupteur conforme au composant Figma `Interrupteur` (63:668) :
 * 44x24px, rayon 100px, #222222 actif / #D9D9D9 inactif, transition 200ms EASE_OUT.
 */
export function ToggleSwitch({
  checked,
  onToggle,
  ariaLabel,
}: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={onToggle}
      className={`relative inline-flex h-[24px] w-[44px] shrink-0 items-center rounded-full p-[3px] transition-colors duration-200 ease-out ${
        checked ? "bg-encre" : "bg-ligne"
      }`}
    >
      <span
        className={`h-[18px] w-[18px] rounded-full bg-blanc shadow-xs transition-transform duration-200 ease-out ${
          checked ? "translate-x-[20px]" : "translate-x-0"
        }`}
      />
    </button>
  );
}
