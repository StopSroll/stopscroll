"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Eye,
  Zap,
  BarChart3,
  Lightbulb,
  TrendingUp,
} from "lucide-react";

interface AnalysisResults {
  neuroScore: number;
  emotionalValence: {
    primary: string;
    intensity: number;
    description: string;
  };
  curiosityGap: {
    score: number;
    description: string;
  };
  readability: {
    score: number;
    description: string;
  };
  contrastPotential: {
    score: number;
    description: string;
  };
  overallVerdict: string;
  improvements: string[];
}

interface AnalysisResultsProps {
  results: AnalysisResults;
  creditsRemaining: number;
}

function getScoreColor(score: number) {
  if (score >= 70) return { text: "text-score-high", bg: "bg-score-high-bg", ring: "text-score-high" };
  if (score >= 40) return { text: "text-score-mid", bg: "bg-score-mid-bg", ring: "text-score-mid" };
  return { text: "text-score-low", bg: "bg-score-low-bg", ring: "text-score-low" };
}

function getScoreLabel(score: number) {
  if (score >= 80) return "Exceptional";
  if (score >= 70) return "Strong";
  if (score >= 55) return "Above Average";
  if (score >= 40) return "Average";
  if (score >= 25) return "Below Average";
  return "Weak";
}

// Circular progress ring
function ScoreRing({ score, size = 140, strokeWidth = 8 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = getScoreColor(score);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        {/* Score ring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className={color.ring}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className={`text-3xl font-bold ${color.text}`}
        >
          {score}
        </motion.span>
        <span className="text-[10px] font-medium text-text-tertiary uppercase tracking-wider mt-0.5">
          {getScoreLabel(score)}
        </span>
      </div>
    </div>
  );
}

// Individual metric card
function MetricCard({
  icon: Icon,
  title,
  score,
  description,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  score: number;
  description: string;
  delay?: number;
}) {
  const color = getScoreColor(score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="p-5 rounded-xl border border-border bg-surface/40 hover:bg-surface transition-colors duration-200"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-border flex items-center justify-center">
            <Icon size={15} className="text-text-secondary" />
          </div>
          <span className="text-sm font-semibold text-text-primary">{title}</span>
        </div>
        <span className={`text-lg font-bold ${color.text}`}>{score}</span>
      </div>

      {/* Score bar */}
      <div className="w-full h-1.5 rounded-full bg-border/50 mb-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 0.8, delay: delay + 0.2, ease: "easeOut" }}
          className={`h-full rounded-full ${
            score >= 70 ? "bg-score-high" : score >= 40 ? "bg-score-mid" : "bg-score-low"
          }`}
        />
      </div>

      <p className="text-xs text-text-secondary leading-relaxed">{description}</p>
    </motion.div>
  );
}

export function AnalysisResultsDashboard({ results, creditsRemaining }: AnalysisResultsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto mt-8"
    >
      {/* Neuro-Score Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-col items-center p-8 rounded-2xl border border-border bg-surface/40 mb-4"
      >
        <div className="flex items-center gap-2 mb-5">
          <Brain size={16} className="text-text-secondary" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-text-tertiary">
            Neuro-Score
          </span>
        </div>
        <ScoreRing score={results.neuroScore} />
        <p className="text-sm text-text-secondary text-center mt-4 max-w-sm leading-relaxed">
          {results.overallVerdict}
        </p>
      </motion.div>

      {/* Metric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <MetricCard
          icon={Eye}
          title="Emotional Valence"
          score={results.emotionalValence.intensity}
          description={`${results.emotionalValence.primary.charAt(0).toUpperCase() + results.emotionalValence.primary.slice(1)} — ${results.emotionalValence.description}`}
          delay={0.2}
        />
        <MetricCard
          icon={Zap}
          title="Curiosity Gap"
          score={results.curiosityGap.score}
          description={results.curiosityGap.description}
          delay={0.3}
        />
        <MetricCard
          icon={TrendingUp}
          title="Readability"
          score={results.readability.score}
          description={results.readability.description}
          delay={0.4}
        />
        <MetricCard
          icon={BarChart3}
          title="Contrast Potential"
          score={results.contrastPotential.score}
          description={results.contrastPotential.description}
          delay={0.5}
        />
      </div>

      {/* Improvements */}
      {results.improvements && results.improvements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="p-5 rounded-xl border border-border bg-surface/40"
        >
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb size={15} className="text-score-mid" />
            <span className="text-sm font-semibold text-text-primary">
              How to improve
            </span>
          </div>
          <ul className="space-y-2">
            {results.improvements.map((tip, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed"
              >
                <span className="w-5 h-5 rounded-md bg-score-mid-bg text-score-mid flex items-center justify-center text-[10px] font-bold mt-0.5 shrink-0">
                  {i + 1}
                </span>
                {tip}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Credits remaining */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center text-xs text-text-tertiary mt-6"
      >
        {creditsRemaining} credit{creditsRemaining !== 1 ? "s" : ""} remaining
      </motion.p>
    </motion.div>
  );
}
