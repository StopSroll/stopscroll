"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Upload your content",
    description: "Drop a thumbnail, post, or banner into the analyzer. We support PNG, JPG, and WebP.",
    visual: (
      <div className="aspect-video rounded-xl bg-surface border border-border flex items-center justify-center overflow-hidden relative">
        <div className="w-20 h-14 rounded-lg bg-surface-elevated border-2 border-dashed border-border-hover flex items-center justify-center">
          <div className="w-5 h-5 rounded bg-border" />
        </div>
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-3 right-3 w-6 h-6 rounded-md bg-accent/10 flex items-center justify-center"
        >
          <ArrowRight size={10} className="text-accent -rotate-90" />
        </motion.div>
      </div>
    ),
  },
  {
    step: "02",
    title: "AI analyzes in seconds",
    description: "Gemini Vision + CLIP neural embeddings score emotional valence, curiosity gap, readability, and feed contrast.",
    visual: (
      <div className="aspect-video rounded-xl bg-surface border border-border flex items-center justify-center gap-3 p-4">
        {[72, 85, 58, 91].map((score, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
            <div className="w-full bg-border/50 rounded-full h-16 relative overflow-hidden">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${score}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                className={`absolute bottom-0 w-full rounded-full ${
                  score >= 70 ? "bg-score-high/60" : score >= 50 ? "bg-score-mid/60" : "bg-score-low/60"
                }`}
              />
            </div>
            <span className="text-[9px] font-mono text-text-tertiary">{score}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    step: "03",
    title: "Get actionable insights",
    description: "Receive a detailed breakdown with a neuro-score, emotional analysis, and specific improvement tips.",
    visual: (
      <div className="aspect-video rounded-xl bg-surface border border-border p-4 flex flex-col justify-center gap-2">
        {["Increase text contrast by 20%", "Add a human face for +15% engagement", "Use warmer tones to trigger curiosity"].map(
          (tip, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-4 h-4 rounded bg-score-mid-bg text-score-mid flex items-center justify-center text-[8px] font-bold shrink-0">
                {i + 1}
              </span>
              <span className="text-[10px] text-text-secondary truncate">{tip}</span>
            </div>
          )
        )}
      </div>
    ),
  },
];

export function TutorialSection() {
  return (
    <section className="py-24 px-6 border-t border-border" id="tutorial">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary mb-3">
            See it in action
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary italic tracking-tight">
            From upload to insight in seconds
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {/* Visual */}
              {s.visual}

              {/* Text */}
              <div className="mt-4">
                <span className="text-[10px] font-mono text-text-tertiary tracking-widest">
                  STEP {s.step}
                </span>
                <h3 className="text-base font-semibold text-text-primary mt-1 mb-1.5 tracking-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {s.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
