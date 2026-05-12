"use client";

import { motion } from "framer-motion";
import { Coins } from "lucide-react";
import { useAuth } from "./AuthProvider";

export function CreditsDisplay() {
  const { profile, loading } = useAuth();

  if (loading || !profile) return null;

  const credits = profile.credits;
  const isLow = credits <= 2;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold transition-colors ${
        isLow
          ? "border-score-low/30 bg-score-low-bg text-score-low"
          : "border-border bg-surface text-text-primary"
      }`}
      id="credits-display"
    >
      <Coins size={12} className={isLow ? "text-score-low" : "text-text-secondary"} />
      <span>{credits}</span>
    </motion.div>
  );
}
