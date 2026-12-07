"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

interface HeroVideoProps {
  src: string;
  label: string;
  className: string;
  style: CSSProperties;
}

export function HeroVideo({
  src,
  label,
  className,
  style,
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    let active = false;
    const handleMediaError = () => {
      if (active && video.error) {
        console.error("Could not load the Hero video.", video.error);
      }
    };

    const updatePlayback = () => {
      const visible = video.getClientRects().length > 0;
      if (visible === active) {
        return;
      }

      active = visible;
      if (active) {
        video.src = src;
        video.load();
        void video.play().catch((error: unknown) => {
          if (
            !active ||
            (error instanceof DOMException && error.name === "AbortError")
          ) {
            return;
          }
          console.error("Could not start the Hero video.", error);
        });
        return;
      }

      video.pause();
      video.removeAttribute("src");
      video.load();
    };

    const observer = new ResizeObserver(updatePlayback);
    observer.observe(video);
    video.addEventListener("error", handleMediaError);
    updatePlayback();

    return () => {
      observer.disconnect();
      video.removeEventListener("error", handleMediaError);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      className={className}
      style={style}
      aria-label={label}
    />
  );
}
