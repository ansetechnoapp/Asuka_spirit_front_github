"use client";

import React, { useEffect, useRef } from "react";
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

interface FigmaAngleState {
  // Matrice affine 2x3 exacte (`relativeTransform`) dans le composant Figma 400x400
  a: number;
  b: number;
  c: number;
  d: number;
  tx: number;
  ty: number;
  // Position exacte de `Reflet` (300x240, SOFT_LIGHT) dans le composant Figma 400x400
  rx: number;
  ry: number;
  // Geometrie exacte de `Ombre` dans le composant Figma 400x400
  ox: number;
  oy: number;
  ow: number;
  oOpacity: number;
}

/**
 * Grille exacte 3x3 extraite de `produit-3d-exact.json` (composant Figma `Produit 3D` 122:27949) :
 * - Chaque variante fait 400x400, `Produit` & `Masque reflet` font 340x340 (85%)
 * - `Reflet` fait 300x240 (75% x 60%), blendMode: SOFT_LIGHT, opacity: 1,
 *   gradient radial: rgba(255,255,255,0.8) 0% -> rgba(255,255,255,0) 100%
 * - Transitions Figma `Zone 1..9` : MOUSE_ENTER -> SMART_ANIMATE 300ms EASE_OUT
 */
const FIGMA_GRID: readonly (readonly FigmaAngleState[])[] = [
  // Ligne haute (Angle 1, 2, 3)
  [
    {
      a: 0.9922779202461243,
      b: -0.12403474003076553,
      c: 0.09431455284357071,
      d: 0.9955424666404724,
      tx: 21.100000381469727,
      ty: 41.20000076293945,
      rx: -60,
      ry: -60,
      ox: 120,
      oy: 356,
      ow: 204,
      oOpacity: 0.12,
    },
    {
      a: 1,
      b: 0,
      c: 0.09431455284357071,
      d: 0.9955424666404724,
      tx: 14.699999809265137,
      ty: 22.5,
      rx: 50,
      ry: -60,
      ox: 80,
      oy: 356,
      ow: 240,
      oOpacity: 0.12,
    },
    {
      a: 0.9922779202461243,
      b: 0.12403474003076553,
      c: 0.09431455284357071,
      d: 0.9955424666404724,
      tx: 49.099998474121094,
      ty: 3.799999952316284,
      rx: 160,
      ry: -60,
      ox: 76,
      oy: 356,
      ow: 204,
      oOpacity: 0.12,
    },
  ],
  // Ligne centrale (Angle 4, 5 [repos], 6)
  [
    {
      a: 0.9922779202461243,
      b: -0.12403474003076553,
      c: 0,
      d: 1,
      tx: 36.400001525878906,
      ty: 42.70000076293945,
      rx: -60,
      ry: 30,
      ox: 120,
      oy: 360,
      ow: 204,
      oOpacity: 0.16,
    },
    {
      a: 1,
      b: 0,
      c: 0,
      d: 1,
      tx: 30,
      ty: 24,
      rx: 50,
      ry: 30,
      ox: 80,
      oy: 360,
      ow: 240,
      oOpacity: 0.16,
    },
    {
      a: 0.9922779202461243,
      b: 0.12403474003076553,
      c: 0,
      d: 1,
      tx: 64.4000015258789,
      ty: 5.300000190734863,
      rx: 160,
      ry: 30,
      ox: 76,
      oy: 360,
      ow: 204,
      oOpacity: 0.16,
    },
  ],
  // Ligne basse (Angle 7, 8, 9)
  [
    {
      a: 0.9922779202461243,
      b: -0.12403474003076553,
      c: -0.09431455284357071,
      d: 0.9955424666404724,
      tx: 51.70000076293945,
      ty: 61.20000076293945,
      rx: -60,
      ry: 120,
      ox: 120,
      oy: 364,
      ow: 204,
      oOpacity: 0.2,
    },
    {
      a: 1,
      b: 0,
      c: -0.09431455284357071,
      d: 0.9955424666404724,
      tx: 45.29999923706055,
      ty: 42.5,
      rx: 50,
      ry: 120,
      ox: 80,
      oy: 364,
      ow: 240,
      oOpacity: 0.2,
    },
    {
      a: 0.9922779202461243,
      b: 0.12403474003076553,
      c: -0.09431455284357071,
      d: 0.9955424666404724,
      tx: 79.69999694824219,
      ty: 23.799999237060547,
      rx: 160,
      ry: 120,
      ox: 76,
      oy: 364,
      ow: 204,
      oOpacity: 0.2,
    },
  ],
];

const REST_STATE = FIGMA_GRID[1][1];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function interpolateFigmaState(nx: number, ny: number): FigmaAngleState {
  const gx = Math.max(-1, Math.min(1, nx)) + 1; // 0..2
  const gy = Math.max(-1, Math.min(1, ny)) + 1; // 0..2

  const c0 = gx >= 2 ? 1 : Math.floor(gx);
  const r0 = gy >= 2 ? 1 : Math.floor(gy);
  const fx = gx - c0;
  const fy = gy - r0;

  const s00 = FIGMA_GRID[r0][c0];
  const s10 = FIGMA_GRID[r0][c0 + 1];
  const s01 = FIGMA_GRID[r0 + 1][c0];
  const s11 = FIGMA_GRID[r0 + 1][c0 + 1];

  const bilerp = (key: keyof FigmaAngleState) =>
    lerp(lerp(s00[key], s10[key], fx), lerp(s01[key], s11[key], fx), fy);

  return {
    a: bilerp("a"),
    b: bilerp("b"),
    c: bilerp("c"),
    d: bilerp("d"),
    tx: bilerp("tx"),
    ty: bilerp("ty"),
    rx: bilerp("rx"),
    ry: bilerp("ry"),
    ox: bilerp("ox"),
    oy: bilerp("oy"),
    ow: bilerp("ow"),
    oOpacity: bilerp("oOpacity"),
  };
}

function computeCssTransforms(
  state: FigmaAngleState,
  useAbsoluteStage: boolean
) {
  // En mode exact Figma (85% dans carre 400x400), tx/ty sont absolus depuis (0, 0).
  // Si un appelant fournit un imageWrapperClassName centre custom, on applique le delta relatif a Angle 5.
  const prodTx = useAbsoluteStage ? state.tx : state.tx - REST_STATE.tx;
  const prodTy = useAbsoluteStage ? state.ty : state.ty - REST_STATE.ty;
  const prodTxPct = (prodTx / 340) * 100;
  const prodTyPct = (prodTy / 340) * 100;

  const productTransform = `translate(${prodTxPct.toFixed(4)}%, ${prodTyPct.toFixed(4)}%) matrix(${state.a.toFixed(6)}, ${state.b.toFixed(6)}, ${state.c.toFixed(6)}, ${state.d.toFixed(6)}, 0, 0)`;

  // Inversion 2x2 de M pour placer Reflet (300x240) aux coordonnees exactes (rx, ry) du composant 400x400
  const det = state.a * state.d - state.b * state.c || 1;
  const ra = state.d / det;
  const rb = -state.b / det;
  const rc = -state.c / det;
  const rd = state.a / det;
  const dxRef = state.rx - state.tx;
  const dyRef = state.ry - state.ty;
  const rtx = (state.d * dxRef - state.c * dyRef) / det;
  const rty = (-state.b * dxRef + state.a * dyRef) / det;
  const rtxPct = (rtx / 300) * 100;
  const rtyPct = (rty / 240) * 100;

  const refletTransform = `translate(${rtxPct.toFixed(4)}%, ${rtyPct.toFixed(4)}%) matrix(${ra.toFixed(6)}, ${rb.toFixed(6)}, ${rc.toFixed(6)}, ${rd.toFixed(6)}, 0, 0)`;

  return { productTransform, refletTransform };
}

const INITIAL_TRANSFORMS = computeCssTransforms(REST_STATE, true);
const INITIAL_DELTA_TRANSFORMS = computeCssTransforms(REST_STATE, false);

/**
 * Reproduction mathematique exacte du composant Figma `Produit 3D` (122:27949) :
 * - Interpolation bilineaire continue a 60/120fps sur les 9 matrices `relativeTransform` exactes de Figma
 * - Amortissement calibre sur SMART_ANIMATE 300ms EASE_OUT (transitions `Zone 1..9`)
 * - Reflet 300x240 en `mix-blend-mode: soft-light` (opacite 1) avec gradient radial exact
 *   (`rgba(255,255,255,0.8) 0% -> rgba(255,255,255,0) 100%`) strictement masque sur le PNG
 * - `Ombre` desactivee par defaut pour correspondre exactement a Figma (`fills[0].visible === false`)
 */
export function Product3DPreview({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  imageWrapperClassName,
  shadowClassName = "bottom-3 h-[16px] w-[62%] blur-[12px]",
  showShadow = false,
  showReflet = true,
  externalTransformClass = "",
  onError,
}: Product3DPreviewProps) {
  const useAbsoluteStage = !imageWrapperClassName;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const productLayerRef = useRef<HTMLDivElement | null>(null);
  const shadowLayerRef = useRef<HTMLDivElement | null>(null);
  const refletRef = useRef<HTMLDivElement | null>(null);

  const reducedMotionRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mq =
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    reducedMotionRef.current = Boolean(mq?.matches);

    function onChange(event: MediaQueryListEvent) {
      reducedMotionRef.current = event.matches;
    }

    mq?.addEventListener("change", onChange);
    return () => {
      mq?.removeEventListener("change", onChange);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  function applyTransforms(cx: number, cy: number) {
    const state = interpolateFigmaState(cx, cy);
    const { productTransform, refletTransform } = computeCssTransforms(
      state,
      useAbsoluteStage
    );

    const prodEl = productLayerRef.current;
    if (prodEl) {
      prodEl.style.transform = productTransform;
    }

    const refletEl = refletRef.current;
    if (refletEl) {
      refletEl.style.transform = refletTransform;
    }

    const shadowEl = shadowLayerRef.current;
    if (shadowEl) {
      const sx = ((state.ox - REST_STATE.ox) / REST_STATE.ow) * 100;
      const sy = state.oy - REST_STATE.oy;
      const scaleX = state.ow / REST_STATE.ow;
      shadowEl.style.transform = `translate3d(calc(-50% + ${sx.toFixed(2)}%), ${sy.toFixed(2)}px, 0) scaleX(${scaleX.toFixed(4)})`;
      shadowEl.style.opacity = state.oOpacity.toFixed(3);
    }
  }

  function startLoop() {
    if (rafIdRef.current !== null || reducedMotionRef.current) return;
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      const t = targetRef.current;
      const c = currentRef.current;

      // Vitesse calibree sur SMART_ANIMATE 300ms EASE_OUT (~98% a 300ms)
      const factor = 1 - Math.exp(-dt * 13.5);

      c.x += (t.x - c.x) * factor;
      c.y += (t.y - c.y) * factor;

      const settled =
        Math.abs(t.x - c.x) < 0.0008 && Math.abs(t.y - c.y) < 0.0008;

      if (settled) {
        c.x = t.x;
        c.y = t.y;
        applyTransforms(c.x, c.y);
        rafIdRef.current = null;
        return;
      }

      applyTransforms(c.x, c.y);
      rafIdRef.current = window.requestAnimationFrame(step);
    };

    rafIdRef.current = window.requestAnimationFrame(step);
  }

  function updatePointer(clientX: number, clientY: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    // Dans la grille 3x3 Figma (Zone 1..9), les centres des zones externes sont a +/- 2/3
    const rawX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const rawY = ((clientY - rect.top) / rect.height) * 2 - 1;

    const nx = Math.max(-1, Math.min(1, rawX * 1.5));
    const ny = Math.max(-1, Math.min(1, rawY * 1.5));

    targetRef.current.x = nx;
    targetRef.current.y = ny;

    if (reducedMotionRef.current) {
      currentRef.current.x = nx;
      currentRef.current.y = ny;
      applyTransforms(nx, ny);
      return;
    }

    startLoop();
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    updatePointer(event.clientX, event.clientY);
  }

  function handlePointerEnter(event: React.PointerEvent<HTMLDivElement>) {
    updatePointer(event.clientX, event.clientY);
  }

  function handlePointerLeave() {
    targetRef.current.x = 0;
    targetRef.current.y = 0;

    if (reducedMotionRef.current) {
      currentRef.current.x = 0;
      currentRef.current.y = 0;
      applyTransforms(0, 0);
      return;
    }

    startLoop();
  }

  const maskUrl = `url("${src}")`;
  const initial = useAbsoluteStage
    ? INITIAL_TRANSFORMS
    : INITIAL_DELTA_TRANSFORMS;

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex items-center justify-center ${className}`}
    >
      {showShadow && (
        <div
          ref={shadowLayerRef}
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 rounded-full bg-black will-change-transform ${shadowClassName}`}
          style={{
            opacity: REST_STATE.oOpacity,
            transform: "translate3d(-50%, 0px, 0) scaleX(1)",
          }}
        />
      )}

      {/* Visuel produit + Reflet SOFT_LIGHT masque sur la silhouette exacte du PNG */}
      <div
        ref={productLayerRef}
        className={`${
          useAbsoluteStage
            ? "absolute left-0 top-0 h-[85%] w-[85%]"
            : `relative ${imageWrapperClassName}`
        } z-10 isolate origin-top-left will-change-transform ${externalTransformClass}`}
        style={{
          transformOrigin: "0 0",
          transform: initial.productTransform,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain select-none"
          draggable={false}
          onError={onError}
        />

        {showReflet && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light"
            style={{
              WebkitMaskImage: maskUrl,
              maskImage: maskUrl,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskSize: "contain",
              maskSize: "contain",
            }}
          >
            {/* Reflet Figma exact : 300x240 dans 340x340 (88.2353% x 70.5882%), radial-gradient 0.8 -> 0 */}
            <div
              ref={refletRef}
              className="absolute left-0 top-0 h-[70.5882%] w-[88.2353%] rounded-full will-change-transform"
              style={{
                transformOrigin: "0 0",
                transform: initial.refletTransform,
                background:
                  "radial-gradient(50% 50% at 50% 50%, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 100%)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
