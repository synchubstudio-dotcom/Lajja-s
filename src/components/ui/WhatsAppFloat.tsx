"use client";

import React from "react";
import { SITE_CONFIG } from "@/lib/constants";

export function WhatsAppFloat() {
  const phoneDigits = SITE_CONFIG.contact.whatsapp.replace(/\D/g, "");
  const defaultMessage =
    "Hi Lajja's Foods, I would like to inquire about ordering fresh Gujarati snacks.";
  const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
    defaultMessage
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 group">
      {/* Hover / Desktop Callout Pill */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#1f5a3d] shadow-lg border border-stone-200/90 opacity-95 group-hover:opacity-100 group-hover:-translate-x-0.5 transition-all"
      >
        <span className="h-2 w-2 rounded-full bg-[#25D366] animate-pulse" />
        <span>Chat on WhatsApp</span>
      </a>

      {/* Floating Circular WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Lajja's Foods on WhatsApp"
        title="Chat with us on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.42)] hover:bg-[#1ebe5d] hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        {/* Subtle Pulse Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping"
          style={{ animationDuration: "2.8s" }}
        />

        {/* Official WhatsApp Glyph */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 h-7 w-7"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.11 29l6.77-1.78a12.75 12.75 0 0 0 6.12 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.72 12.72 0 0 0 16.004 3.2Zm7.46 18.17c-.31.88-1.82 1.68-2.53 1.78-.65.1-1.47.14-2.37-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.46-6.47-5.72-.19-.25-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.02-.48h.73c.23 0 .55-.09.86.66.31.76 1.07 2.61 1.16 2.8.09.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.61 2.1 2.61 1.44 1.29 2.66 1.69 3.04 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.5-.32.85-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.28.72.44.09.16.09.92-.22 1.8Z" />
        </svg>
      </a>
    </div>
  );
}
