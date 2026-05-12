"use client";

import { motion } from "framer-motion";
import { ImageIcon, Film } from "lucide-react";

export type ContentType = "image" | "video";

interface ContentTypeToggleProps {
  selected: ContentType;
  onSelect: (type: ContentType) => void;
}

export function ContentTypeToggle({
  selected,
  onSelect,
}: ContentTypeToggleProps) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-surface border border-border w-fit mx-auto mb-6">
      {/* Image */}
      <button
        onClick={() => onSelect("image")}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                     transition-all duration-200 cursor-pointer ${
                       selected === "image"
                         ? "text-text-primary"
                         : "text-text-tertiary hover:text-text-secondary"
                     }`}
        id="content-type-image"
      >
        {selected === "image" && (
          <motion.div
            layoutId="content-type-bg"
            className="absolute inset-0 bg-background border border-border rounded-lg shadow-sm"
            transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          <ImageIcon size={15} />
          Image
        </span>
        <span className="relative z-10 text-[10px] px-1.5 py-0.5 rounded-full bg-score-high-bg text-score-high font-semibold">
          1 credit
        </span>
      </button>

      {/* Video */}
      <button
        onClick={() => onSelect("video")}
        disabled
        className="relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                   text-text-tertiary cursor-not-allowed opacity-60"
        id="content-type-video"
      >
        <span className="flex items-center gap-2">
          <Film size={15} />
          Video
        </span>
        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-surface-elevated border border-border text-text-tertiary font-semibold">
          Coming Soon
        </span>
      </button>
    </div>
  );
}
