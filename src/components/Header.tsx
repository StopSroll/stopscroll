"use client";

import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { CreditsDisplay } from "./CreditsDisplay";
import { AuthModal } from "./AuthModal";
import { useAuth } from "./AuthProvider";
import { motion } from "framer-motion";
import { LogOut, User } from "lucide-react";

export function Header() {
  const { user, profile, loading, signOut } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl"
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
              <svg
                width="14"
                height="14"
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
            <span className="text-sm font-semibold tracking-tight text-text-primary">
              StopScroll
            </span>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {!loading && (
              <>
                {user && profile ? (
                  <>
                    <CreditsDisplay />
                    <div className="w-px h-4 bg-border" />

                    {/* User menu */}
                    <div className="relative">
                      <button
                        onClick={() => setShowMenu(!showMenu)}
                        className="flex items-center gap-2 cursor-pointer"
                        id="user-menu-btn"
                      >
                        {profile.avatar_url ? (
                          <img
                            src={profile.avatar_url}
                            alt={profile.display_name}
                            className="w-7 h-7 rounded-full border border-border"
                          />
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-surface border border-border flex items-center justify-center">
                            <User size={13} className="text-text-secondary" />
                          </div>
                        )}
                      </button>

                      {/* Dropdown */}
                      {showMenu && (
                        <>
                          <div
                            className="fixed inset-0 z-40"
                            onClick={() => setShowMenu(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: 4, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className="absolute right-0 top-10 z-50 w-52 bg-background border border-border
                                       rounded-xl shadow-lg overflow-hidden"
                          >
                            <div className="px-4 py-3 border-b border-border">
                              <p className="text-sm font-medium text-text-primary truncate">
                                {profile.display_name}
                              </p>
                              <p className="text-xs text-text-tertiary truncate">
                                {profile.email}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setShowMenu(false);
                                signOut();
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-text-secondary
                                         hover:bg-surface transition-colors cursor-pointer"
                              id="sign-out-btn"
                            >
                              <LogOut size={14} />
                              Sign out
                            </button>
                          </motion.div>
                        </>
                      )}
                    </div>
                  </>
                ) : (
                  <button
                    onClick={() => setShowAuth(true)}
                    className="px-4 py-1.5 rounded-full bg-accent text-accent-text
                               text-xs font-semibold hover:bg-accent-hover
                               transition-colors cursor-pointer"
                    id="sign-in-btn"
                  >
                    Sign In
                  </button>
                )}
              </>
            )}
            <ThemeToggle />
          </div>
        </div>
      </motion.header>

      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
}
