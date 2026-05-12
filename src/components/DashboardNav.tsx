"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CreditsDisplay } from "@/components/CreditsDisplay";
import { motion } from "framer-motion";
import { LogOut, User, LayoutDashboard } from "lucide-react";

export function DashboardNav() {
  const { profile, signOut } = useAuth();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left — Logo + Dashboard label */}
        <div className="flex items-center gap-3">
          <a href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="5" height="5" rx="1" className="fill-accent-text" />
                <rect x="8" y="1" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.6" />
                <rect x="1" y="8" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.6" />
                <rect x="8" y="8" width="5" height="5" rx="1" className="fill-accent-text" opacity="0.3" />
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight text-text-primary">
              StopScroll
            </span>
          </a>
          <div className="w-px h-4 bg-border hidden sm:block" />
          <div className="hidden sm:flex items-center gap-1.5 text-text-tertiary">
            <LayoutDashboard size={13} />
            <span className="text-xs font-medium">Dashboard</span>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <CreditsDisplay />
          <div className="w-px h-4 bg-border" />
          <ThemeToggle />
          <div className="w-px h-4 bg-border" />

          {/* User Menu */}
          {profile && (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center gap-2 cursor-pointer"
                id="dashboard-user-menu"
              >
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt={profile.display_name}
                    className="w-7 h-7 rounded-full border border-border" />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-surface border border-border flex items-center justify-center">
                    <User size={13} className="text-text-secondary" />
                  </div>
                )}
                <span className="text-sm font-medium text-text-primary hidden sm:block">
                  {profile.display_name}
                </span>
              </button>

              {showMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="absolute right-0 top-10 z-50 w-52 bg-background border border-border rounded-xl shadow-lg overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-sm font-medium text-text-primary truncate">{profile.display_name}</p>
                      <p className="text-xs text-text-tertiary truncate">{profile.email}</p>
                      <p className="text-xs text-text-tertiary mt-1">
                        {profile.credits} credits · {profile.total_analyses} analyses
                      </p>
                    </div>
                    <a href="/"
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-text-secondary hover:bg-surface transition-colors"
                    >
                      ← Back to home
                    </a>
                    <button
                      onClick={() => { setShowMenu(false); signOut(); }}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-text-secondary hover:bg-surface transition-colors cursor-pointer border-t border-border"
                      id="dashboard-sign-out"
                    >
                      <LogOut size={14} />
                      Sign out
                    </button>
                  </motion.div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
