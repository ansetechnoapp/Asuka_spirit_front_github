"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type ProductPointerFrame = {
  matrix: readonly [number, number, number, number, number, number];
  viewBox: readonly [number, number];
};

export type ProductPointerFrames = readonly [
  ProductPointerFrame,
  ProductPointerFrame,
  ProductPointerFrame,
  ProductPointerFrame,
  ProductPointerFrame,
  ProductPointerFrame,
  ProductPointerFrame,
  ProductPointerFrame,
  ProductPointerFrame,
];

type Product3DViewerProps = {
  src: string;
  altSrc?: string;
  pointerTransforms?: ProductPointerFrames;
  allowImageOverflow?: boolean;
  scrollZoom?: boolean;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function Product3DViewer({
  src,
  altSrc,
  pointerTransforms,
  allowImageOverflow = false,
  scrollZoom = false,
  alt,
  sizes,
  className = "",
  priority = false,
}: Product3DViewerProps) {
  const [pointerPosition, setPointerPosition] = useState({ x: 1, y: 1 });
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean; edge: boolean }>({
    rx: 0,
    ry: 0,
    active: false,
    edge: false,
  });
  const scrollZoomRef = useRef<HTMLDivElement>(null);

  function getPointerTransform() {
    if (!pointerTransforms) return undefined;

    const positionX = Math.max(0, Math.min(2, pointerPosition.x));
    const positionY = Math.max(0, Math.min(2, pointerPosition.y));
    const col = Math.min(1, Math.floor(positionX));
    const row = Math.min(1, Math.floor(positionY));
    const fractionX = positionX - col;
    const fractionY = positionY - row;

    function normalizeFrame(frame: ProductPointerFrame) {
      const [a, b, c, d, x, y] = frame.matrix;
      const [width, height] = frame.viewBox;
      const scale = Math.min(400 / width, 400 / height);
      const offsetX = (400 - width * scale) / 2;
      const offsetY = (400 - height * scale) / 2;
      return [a * scale, b * scale, c * scale, d * scale, x * scale + offsetX, y * scale + offsetY];
    }

    const topLeft = normalizeFrame(pointerTransforms[row * 3 + col]);
    const topRight = normalizeFrame(pointerTransforms[row * 3 + col + 1]);
    const bottomLeft = normalizeFrame(pointerTransforms[(row + 1) * 3 + col]);
    const bottomRight = normalizeFrame(pointerTransforms[(row + 1) * 3 + col + 1]);
    const interpolate = (index: number) => {
      const top = topLeft[index] + (topRight[index] - topLeft[index]) * fractionX;
      const bottom = bottomLeft[index] + (bottomRight[index] - bottomLeft[index]) * fractionX;
      return top + (bottom - top) * fractionY;
    };

    const [a, b, c, d, x, y] = [0, 1, 2, 3, 4, 5].map(interpolate);
    return `translate(${(x / 3.4).toFixed(3)}%, ${(y / 3.4).toFixed(3)}%) matrix(${a.toFixed(6)}, ${b.toFixed(6)}, ${c.toFixed(6)}, ${d.toFixed(6)}, 0, 0)`;
  }

  useEffect(() => {
    if (!scrollZoom) return;

    const element = scrollZoomRef.current;
    if (!element) return;

    let frame = 0;
    const updateScrollZoom = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const rect = (element.parentElement ?? element).getBoundingClientRect();
        const progress = prefersReducedMotion
          ? 0
          : Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));

        element.style.setProperty("--product-scroll-scale", (1 + progress * 0.25).toFixed(3));
        element.style.setProperty("--product-scroll-y", `${-progress * 24}px`);
      });
    };

    updateScrollZoom();
    window.addEventListener("scroll", updateScrollZoom, { passive: true });
    window.addEventListener("resize", updateScrollZoom);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollZoom);
      window.removeEventListener("resize", updateScrollZoom);
    };
  }, [scrollZoom]);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;

    if (pointerTransforms) {
      const range = 1.25;
      setPointerPosition({
        x: Math.max(0, Math.min(1, 0.5 + (nx - 0.5) * range)) * 2,
        y: Math.max(0, Math.min(1, 0.5 + (ny - 0.5) * range)) * 2,
      });
      return;
    }

    const col = nx < 0.333 ? -1 : nx > 0.666 ? 1 : 0;
    const row = ny < 0.333 ? -1 : ny > 0.666 ? 1 : 0;

    setTilt({
      rx: -row * 7,
      ry: col * 10,
      active: true,
      edge: col !== 0 || row !== 0,
    });
  }

  function handlePointerLeave() {
    setPointerPosition({ x: 1, y: 1 });
    setTilt({ rx: 0, ry: 0, active: false, edge: false });
  }

  return (
    <div
      onPointerMove={pointerTransforms ? undefined : handlePointerMove}
      onPointerLeave={pointerTransforms ? undefined : handlePointerLeave}
      className="relative flex h-full w-full select-none items-center justify-center"
      style={{ perspective: "1100px" }}
    >
      <div
        ref={scrollZoom ? scrollZoomRef : undefined}
        className={`relative flex items-center justify-center ${
          pointerTransforms || scrollZoom ? "h-[88%] w-[88%]" : "h-full w-full"
        } ${
          scrollZoom ? "will-change-transform" : ""
        }`}
        style={
          scrollZoom
            ? {
                transform: "translate3d(0, var(--product-scroll-y, 0px), 0) scale(var(--product-scroll-scale, 1))",
                transformOrigin: "center center",
              }
            : undefined
        }
      >
        <div
          className={`relative ${
            pointerTransforms
              ? `aspect-square w-full max-h-full ${allowImageOverflow ? "overflow-visible" : "overflow-hidden"}`
              : "h-full w-full"
          } transition-transform duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none`}
          style={{
            transform: tilt.active
              ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`
              : "rotateX(0deg) rotateY(0deg) scale(1)",
            transformStyle: "preserve-3d",
          }}
        >
          {pointerTransforms ? (
            <div
              className="absolute left-0 top-0 h-[85%] w-[85%] transition-transform duration-[50ms] ease-out motion-reduce:transition-none"
              style={{ transform: getPointerTransform(), transformOrigin: "top left" }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                loading={priority ? undefined : "eager"}
                priority={priority}
                sizes={sizes}
                unoptimized
                draggable={false}
                className={`pointer-events-none ${className}`}
              />
            </div>
          ) : (
            <Image
              src={src}
              alt={alt}
              fill
              loading={priority ? undefined : "eager"}
              priority={priority}
              sizes={sizes}
              className={`transition-opacity duration-300 motion-reduce:transition-none ${
                altSrc && tilt.edge ? "opacity-0" : "opacity-100"
              } ${className}`}
            />
          )}
          {altSrc && (
            <Image
              src={altSrc}
              alt=""
              aria-hidden="true"
              fill
              loading="eager"
              sizes={sizes}
              className={`transition-opacity duration-300 motion-reduce:transition-none ${
                tilt.edge ? "opacity-100" : "opacity-0"
              } ${className}`}
            />
          )}
        </div>
      </div>
      {pointerTransforms && (
        <div
          aria-hidden="true"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="absolute -inset-[6%] z-30"
        />
      )}
    </div>
  );
}
