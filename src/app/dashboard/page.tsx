"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ImageIcon, Film, Sparkles, History } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { AuthModal } from "@/components/AuthModal";
import { DashboardNav } from "@/components/DashboardNav";
import { UploadZone } from "@/components/UploadZone";
import { ReelsAnalyzer } from "@/components/ReelsAnalyzer";

type Tab = "posts" | "reels";

export default function DashboardPage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("posts");
  const [showAuth, setShowAuth] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      setShowAuth(true);
    }
  }, [loading, user]);

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        >
          <Sparkles size={24} className="text-text-tertiary" />
        </motion.div>
      </div>
    );
  }

  // Show auth modal for unauthenticated users
  if (!user) {
    return (
      <>
        <div className="min-h-dvh flex flex-col items-center justify-center px-6">
          <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center mb-4">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="1" y="1" width="5" height="5" rx="1" className="fill-accent-text" />
              <rect x="8" y="1" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.6" />
              <rect x="1" y="8" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.6" />
              <rect x="8" y="8" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.3" />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-text-primary mb-2">Sign in to continue</h2>
          <p className="text-sm text-text-secondary mb-6">You need an account to use the dashboard.</p>
          <button
            onClick={() => setShowAuth(true)}
            className="px-6 py-2.5 rounded-full bg-accent text-accent-text text-sm font-semibold cursor-pointer"
          >
            Sign In
          </button>
        </div>
        <AuthModal isOpen={showAuth} onClose={() => { setShowAuth(false); if (!user) router.push("/"); }} />
      </>
    );
  }

  return (
    <div className="min-h-dvh bg-background">
      <DashboardNav />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-semibold text-text-primary tracking-tight">
            Welcome back{profile?.display_name ? `, ${profile.display_name}` : ""}
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Choose an analyzer to evaluate your content.
          </p>
        </motion.div>

        {/* Tab Selector */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex items-center gap-1 p-1 rounded-xl bg-surface border border-border w-fit mb-8"
        >
          <button
            onClick={() => setActiveTab("posts")}
            className={`relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium
                         transition-all duration-200 cursor-pointer ${
                           activeTab === "posts"
                             ? "text-text-primary"
                             : "text-text-tertiary hover:text-text-secondary"
                         }`}
            id="tab-posts"
          >
            {activeTab === "posts" && (
              <motion.div
                layoutId="dashboard-tab"
                className="absolute inset-0 bg-background border border-border rounded-lg shadow-sm"
                transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <ImageIcon size={15} />
              Post Analyzer
            </span>
            <span className="relative z-10 text-[10px] px-1.5 py-0.5 rounded-full bg-score-high-bg text-score-high font-semibold">
              1 cr
            </span>
          </button>

          <button
            onClick={() => setActiveTab("reels")}
            className={`relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium
                         transition-all duration-200 cursor-pointer ${
                           activeTab === "reels"
                             ? "text-text-primary"
                             : "text-text-tertiary hover:text-text-secondary"
                         }`}
            id="tab-reels"
          >
            {activeTab === "reels" && (
              <motion.div
                layoutId="dashboard-tab"
                className="absolute inset-0 bg-background border border-border rounded-lg shadow-sm"
                transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Film size={15} />
              Reels Analyzer
            </span>
            <span className="relative z-10 text-[10px] px-1.5 py-0.5 rounded-full bg-surface-elevated border border-border text-text-tertiary font-semibold">
              Soon
            </span>
          </button>
        </motion.div>

        {/* Active Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "posts" ? <UploadZone /> : <ReelsAnalyzer />}
        </motion.div>
      </main>
    </div>
  );
}
