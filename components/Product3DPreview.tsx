"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Product3DPreviewProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageWrapperClassName?: string;
  shadowClassName?: string;
  showShadow?: boolean;
  showReflet?: boolean;
  externalTransformClass?: string;
  onError?: () => void;
}

/**
 * Reproduction fidele du composant Figma `Produit 3D` (122:27949) :
 * - Grille 3x3 de zones de survol (Zone 1..9 -> SMART_ANIMATE 300ms EASE_OUT)
 * - Rotation 3D subtile (rotateX / rotateY) en perspective
 * - Reflet radial masque exactement sur la silhouette du produit (mask-image)
 * - Ombre elliptique au sol decalee en sens oppose
 */
export function Product3DPreview({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  imageWrapperClassName = "h-[76%] w-[76%]",
  shadowClassName = "bottom-3 h-[16px] w-[62%] blur-[12px]",
  showShadow = true,
  showReflet = true,
  externalTransformClass = "",
  onError,
}: Product3DPreviewProps) {
  const [tilt, setTilt] = useState<{
    rx: number;
    ry: number;
    gx: number;
    gy: number;
    active: boolean;
  }>({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 42,
    active: false,
  });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    // Grille 3x3 exacte (Zone 1..9 Figma)
    const zoneX = nx < 0.333 ? -1 : nx > 0.666 ? 1 : 0;
    const zoneY = ny < 0.333 ? -1 : ny > 0.666 ? 1 : 0;

    setTilt({
      rx: -zoneY * 7,
      ry: zoneX * 9,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
      active: true,
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 42, active: false });
  }

  const maskUrl = `url("${src}")`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative flex items-center justify-center [perspective:900px] ${className}`}
    >
      {/* Ombre au sol dynamique (decalee en sens oppose de la rotation) */}
      {showShadow && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-encre/15 transition-transform duration-300 ease-out ${shadowClassName}`}
          style={{
            transform: `translate3d(${tilt.ry * -0.9}px, ${tilt.rx * 0.25}px, 0) scale(${
              tilt.active ? 1.05 : 1
            })`,
          }}
        />
      )}

      {/* Visuel produit + Reflet radial masque sur la silhouette exacte du PNG */}
      <div
        className={`relative transition-transform duration-300 ease-out will-change-transform ${imageWrapperClassName} ${externalTransformClass}`}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.035)`
            : "rotateX(0deg) rotateY(0deg) scale(1)",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain"
          onError={onError}
        />

        {showReflet && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out"
            style={{
              opacity: tilt.active ? 0.65 : 0,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 64%)`,
              WebkitMaskImage: maskUrl,
              maskImage: maskUrl,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          />
        )}
      </div>
    </div>
  );
}
