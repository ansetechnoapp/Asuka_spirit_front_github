"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { useCart } from "@/context/CartContext";

export function SpadeIcon({ className = "h-[23px] w-[23px]" }: { className?: string }) {
  return <Image src="/icon.svg" width={60} height={60} alt="" className={className} />;
}

export function CategoryPill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-[32px] items-center rounded-full bg-[#E9E9E9] px-4 text-[13px] font-normal leading-none text-[#222222] sm:px-5 sm:text-[15px] ${className}`}
    >
      {children}
    </span>
  );
}

export function EnSavoirPlusButton({
  href = "#",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex h-[64px] w-[144px] items-center justify-between rounded-[14px] border border-[#222222] bg-transparent px-4 text-[14px] font-normal leading-[1.2] text-[#222222] transition-all duration-200 hover:bg-[#222222] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222] motion-reduce:transition-none sm:h-[80px] sm:w-[167px] sm:rounded-[16px] sm:px-5 sm:text-[15px] ${className}`}
    >
      <span>
        En savoir
        <br />
        plus
      </span>
      <svg
        viewBox="0 0 24 24"
        className="h-[20px] w-[20px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none sm:h-[22px] sm:w-[22px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 18 18 6" />
        <path d="M8 6h10v10" />
      </svg>
    </a>
  );
}

export function TextArrowLink({
  href = "#",
  children,
  className = "",
}: {
  href?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 rounded-sm text-[14px] font-semibold text-[#222222] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222] ${className}`}
    >
      <span>{children}</span>
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 18 18 6" />
        <path d="M8 6h10v10" />
      </svg>
    </a>
  );
}

export function PrimaryButton({
  children,
  href = "#",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-[56px] items-center justify-center whitespace-nowrap rounded-[14px] bg-[#4D4D4D] px-6 text-[15px] font-semibold leading-none text-white transition-all duration-200 hover:bg-[#222222] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222] motion-reduce:transition-none sm:h-[64px] sm:text-[16px] ${className}`}
    >
      {children}
    </a>
  );
}

export function AddToCartButton({
  productId,
  className = "",
  label = "Ajouter au panier",
}: {
  productId: string;
  className?: string;
  label?: string;
}) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    addItem(productId);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex h-[56px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[14px] px-6 text-[15px] font-semibold leading-none text-white transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#222222] disabled:cursor-not-allowed disabled:bg-[#E9E9E9] disabled:text-[#9B9B9B] motion-reduce:transition-none sm:h-[64px] sm:text-[16px] ${
        justAdded ? "bg-[#1E9E5A] hover:bg-[#1E9E5A]" : "bg-[#4D4D4D] hover:bg-[#222222]"
      } ${className}`}
    >
      {justAdded ? "Ajouté au panier ✓" : label}
    </button>
  );
}
