"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Upload",
    description: "Drop your thumbnail, post, or banner into the analyzer.",
  },
  {
    number: "02",
    title: "Select platform",
    description:
      "Choose the target — YouTube, Instagram, TikTok, or X — so we tailor the analysis.",
  },
  {
    number: "03",
    title: "Get your score",
    description:
      "Receive a neuro-score, emotional breakdown, and a simulated feed placement in seconds.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-text-tertiary mb-3">
            How it works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary italic tracking-tight">
            Three steps. One verdict.
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              {/* Connector line — hidden on mobile, visible on md+ except last */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-5 left-[calc(100%+4px)] w-[calc(100%-24px)] h-px bg-border" />
              )}

              <span className="text-xs font-mono text-text-tertiary tracking-widest mb-3 block">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-text-primary mb-2 tracking-tight">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
