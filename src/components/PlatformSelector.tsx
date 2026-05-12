"use client";

import { motion } from "framer-motion";

export type Platform = "youtube" | "instagram" | "tiktok" | "x";

interface PlatformSelectorProps {
  selected: Platform | null;
  onSelect: (platform: Platform) => void;
  disabled?: boolean;
}

const platforms: { id: Platform; label: string }[] = [
  { id: "youtube", label: "YouTube" },
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "x", label: "X" },
];

function PlatformIcon({ id }: { id: Platform }) {
  switch (id) {
    case "youtube":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "tiktok":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case "x":
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function PlatformSelector({ selected, onSelect, disabled = false }: PlatformSelectorProps) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-2 ${disabled ? "opacity-50 pointer-events-none" : ""}`}>
      {platforms.map((platform) => {
        const isActive = selected === platform.id;
        return (
          <motion.button
            key={platform.id}
            onClick={() => !disabled && onSelect(platform.id)}
            whileTap={disabled ? {} : { scale: 0.97 }}
            disabled={disabled}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${disabled ? "cursor-not-allowed" : "cursor-pointer"} ${
              isActive
                ? "bg-accent text-accent-text shadow-sm"
                : "bg-surface text-text-secondary border border-border hover:border-border-hover hover:text-text-primary"
            }`}
            id={`platform-${platform.id}`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <PlatformIcon id={platform.id} />
              {platform.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
