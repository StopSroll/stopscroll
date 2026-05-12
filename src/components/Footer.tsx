"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="border-t border-border py-10 px-6"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
            <svg
              width="12"
              height="12"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="1" y="1" width="5" height="5" rx="1" className="fill-accent-text" />
              <rect x="8" y="1" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.6" />
              <rect x="1" y="8" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.6" />
              <rect x="8" y="8" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.3" />
            </svg>
          </div>
          <span className="text-sm font-semibold text-text-primary tracking-tight">
            StopScroll
          </span>
        </div>

        {/* Info */}
        <p className="text-xs text-text-tertiary text-center sm:text-right max-w-sm">
          Powered by Gemini Vision & CLIP neural embeddings.
          <br className="hidden sm:block" /> Images analyzed in real-time and never stored without permission.
        </p>
      </div>
    </motion.footer>
  );
}
