"use client";

import React from "react";
import Image from "next/image";

export interface LajjasLoaderProps {
  /** Size variant of the central emblem */
  size?: "sm" | "md" | "lg";
  /** If true, wraps in a full-screen overlay (ideal for Next.js loading.tsx) */
  fullScreen?: boolean;
  /** Custom text to display below the logo */
  message?: string;
  /** Whether to show the animated progress bar */
  showProgress?: boolean;
  /** Additional custom classes */
  className?: string;
}

export function LajjasLoader({
  size = "md",
  fullScreen = false,
  message = "Preparing fresh authentic flavors...",
  showProgress = true,
  className = "",
}: LajjasLoaderProps) {
  // Dimensions based on size
  const sizeMap = {
    sm: {
      outer: "w-[72px] h-[72px]",
      inner: "w-14 h-14",
      title: "text-lg",
      subtitle: "text-[10px]",
    },
    md: {
      outer: "w-28 h-28",
      inner: "w-20 h-20",
      title: "text-2xl",
      subtitle: "text-xs",
    },
    lg: {
      outer: "w-36 h-36",
      inner: "w-28 h-28",
      title: "text-3xl",
      subtitle: "text-sm",
    },
  }[size];

  const content = (
    <div className={`flex flex-col items-center justify-center text-center select-none ${className}`}>
      {/* Central Emblem & Spinning Rings */}
      <div className="relative flex items-center justify-center">
        {/* Ambient Glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#d7b16b]/20 via-[#1f5a3d]/15 to-transparent blur-xl scale-125" />

        {/* Outer Rotating Artisan Track */}
        <div
          className={`relative ${sizeMap.outer} rounded-full border-2 border-stone-200/80 border-t-[#1f5a3d] border-r-[#d7b16b] border-b-transparent border-l-transparent animate-lajjas-spin shadow-sm`}
          style={{ willChange: "transform" }}
        />

        {/* Counter-rotating Accent Dots Ring */}
        <div
          className="absolute w-[88%] h-[88%] rounded-full border border-dashed border-[#d7b16b]/40 animate-spin"
          style={{ animationDuration: "6s", animationDirection: "reverse" }}
        />

        {/* Inner Heritage Medallion */}
        <div
          className={`absolute ${sizeMap.inner} rounded-full bg-white/95 border-2 border-[#d7b16b]/60 shadow-md flex items-center justify-center p-2 animate-lajjas-pulse`}
        >
          <Image
            src="/images/lajjas-logo.png"
            alt="Lajja's — Ghar Se Bana, Dil Tak Pahuche"
            width={408}
            height={320}
            priority
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Brand Typography */}
      <div className="mt-5 space-y-1">
        <h2 className={`font-serif font-black ${sizeMap.title} tracking-tight text-[#1f5a3d]`}>
          <span className="bg-gradient-to-r from-[#1f5a3d] via-[#b45309] to-[#1f5a3d] bg-clip-text text-transparent animate-lajjas-shimmer">
            Lajja&apos;s Foods
          </span>
        </h2>
        <p className={`font-sans font-semibold uppercase tracking-widest text-[#d7b16b] ${sizeMap.subtitle}`}>
          Authentic Gujarati Delicacies
        </p>
      </div>

      {/* Context Message */}
      {message && (
        <p className="mt-2 text-xs font-medium text-stone-500 max-w-xs animate-pulse">
          {message}
        </p>
      )}

      {/* Progress Shimmer Bar */}
      {showProgress && (
        <div className="mt-4 w-44 h-1.5 rounded-full bg-stone-200/80 overflow-hidden relative shadow-inner">
          <div className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-[#1f5a3d] via-[#d7b16b] to-[#1f5a3d] animate-lajjas-progress" />
        </div>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading page content"
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#FDFBF7]/90 backdrop-blur-md transition-opacity duration-300"
      >
        {content}
      </div>
    );
  }

  return (
    <div role="status" aria-live="polite" aria-label="Loading content" className="py-8">
      {content}
    </div>
  );
}

export default LajjasLoader;
