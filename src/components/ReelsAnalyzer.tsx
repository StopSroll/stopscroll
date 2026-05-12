"use client";

import { motion } from "framer-motion";
import { Film, Sparkles } from "lucide-react";

export function ReelsAnalyzer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <div className="rounded-2xl border-2 border-dashed border-border bg-surface/30 p-12 sm:p-16 text-center">
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-surface-elevated border border-border mx-auto mb-6
                        flex items-center justify-center">
          <Film size={28} className="text-text-tertiary" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                        bg-surface-elevated border border-border mb-5">
          <Sparkles size={11} className="text-score-mid" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-text-tertiary">
            Coming in V2
          </span>
        </div>

        {/* Text */}
        <h3 className="text-xl font-semibold text-text-primary mb-3 tracking-tight">
          Reels & Short Video Analyzer
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed max-w-sm mx-auto mb-6">
          Analyze TikToks, Instagram Reels, and YouTube Shorts for hook strength,
          pacing, and retention prediction. Powered by Meta&apos;s Tribe V2.
        </p>

        {/* What's coming */}
        <div className="inline-flex flex-col gap-2 text-left">
          {[
            "First 3-second hook analysis",
            "Pacing & retention curve prediction",
            "Audio-visual sync scoring",
            "Trending format detection",
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-2.5">
              <div className="w-1 h-1 rounded-full bg-score-mid" />
              <span className="text-xs text-text-secondary">{feature}</span>
            </div>
          ))}
        </div>

        {/* Notify */}
        <div className="mt-8 pt-6 border-t border-border">
          <p className="text-xs text-text-tertiary">
            We&apos;ll notify you when this feature launches. Stay tuned.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
