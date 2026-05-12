"use client";

import { motion } from "framer-motion";
import { UploadZone } from "./UploadZone";

export function AnalyzerSection() {
  return (
    <section
      id="analyzer"
      className="py-24 px-6 border-t border-border bg-surface/30"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary mb-3">
            Analyzer
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary italic tracking-tight mb-4">
            Put your content to the test
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-md mx-auto leading-relaxed">
            Upload a single image per session. Select your target platform and
            let the AI do the rest.
          </p>
        </motion.div>

        {/* Upload Zone */}
        <UploadZone />
      </div>
    </section>
  );
}
