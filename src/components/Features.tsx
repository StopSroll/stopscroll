"use client";

import { motion } from "framer-motion";
import { Brain, Eye, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Neuro-Score",
    description:
      "CLIP neural embeddings rate your image's raw attention-grabbing power on a 0–100 scale.",
  },
  {
    icon: Eye,
    title: "Emotional Valence",
    description:
      "Gemini Vision decodes the dominant emotion your image triggers — curiosity, awe, urgency, or fear.",
  },
  {
    icon: Zap,
    title: "Curiosity Gap",
    description:
      "Measures how effectively your content creates an information gap that compels a click.",
  },
  {
    icon: BarChart3,
    title: "Competitor Shadow",
    description:
      "See your content placed in a simulated feed alongside competitors to gauge visual standout.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function Features() {
  return (
    <section className="py-24 px-6">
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
            What we analyze
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary italic tracking-tight">
            Four dimensions of virality
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative p-6 sm:p-8 rounded-2xl border border-border
                         bg-surface/40 hover:bg-surface transition-all duration-300
                         hover:shadow-sm"
            >
              <div
                className="w-10 h-10 rounded-xl bg-surface-elevated border border-border
                            flex items-center justify-center mb-5
                            group-hover:border-border-hover transition-colors duration-300"
              >
                <feature.icon
                  size={18}
                  className="text-text-secondary group-hover:text-text-primary transition-colors"
                />
              </div>
              <h3 className="text-base font-semibold text-text-primary mb-2 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
