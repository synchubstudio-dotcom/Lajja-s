import React from "react";
import { Globe, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

interface SocialLinksProps {
  variant?: "header" | "footer" | "light";
  className?: string;
}

export function SocialLinks({ variant = "footer", className = "" }: SocialLinksProps) {
  const itemClasses =
    variant === "header"
      ? "p-1.5 rounded-full text-stone-200 hover:text-white hover:bg-white/15 transition-colors"
      : "inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#1f5a3d]/25 bg-white text-[#1f5a3d] hover:bg-[#1f5a3d] hover:text-white hover:border-[#1f5a3d] shadow-2xs transition-all";

  const iconSize = variant === "header" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Website */}
      <a
        href={SITE_CONFIG.social.website}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Lajja's Foods Website"
        title="Website"
        className={itemClasses}
      >
        <Globe className={iconSize} />
      </a>

      {/* Instagram */}
      <a
        href={SITE_CONFIG.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Lajja's Foods on Instagram"
        title="Instagram"
        className={itemClasses}
      >
        <svg
          className={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>

      {/* Facebook */}
      <a
        href={SITE_CONFIG.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow Lajja's Foods on Facebook"
        title="Facebook"
        className={itemClasses}
      >
        <svg
          className={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </a>

      {/* Email */}
      <a
        href={`mailto:${SITE_CONFIG.contact.email}`}
        aria-label={`Email Lajja's Foods at ${SITE_CONFIG.contact.email}`}
        title={SITE_CONFIG.contact.email}
        className={itemClasses}
      >
        <Mail className={iconSize} />
      </a>
    </div>
  );
}
