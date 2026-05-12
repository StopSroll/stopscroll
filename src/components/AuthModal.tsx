"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Loader2, Lock, Zap } from "lucide-react";
import { useAuth } from "./AuthProvider";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AuthTab = "signin" | "signup";

const DEMO_EMAIL = "demo@stopscroll.app";
const DEMO_PASSWORD = "demo1234";

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { signInWithPassword, signUpWithPassword, signInWithGoogle } = useAuth();
  const [tab, setTab] = useState<AuthTab>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    setLoading(true);
    setError(null);

    const result =
      tab === "signin"
        ? await signInWithPassword(email, password)
        : await signUpWithPassword(email, password);

    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      handleClose();
    }
  };

  const handleDemoLogin = async () => {
    setDemoLoading(true);
    setError(null);

    // Try to sign in first
    let result = await signInWithPassword(DEMO_EMAIL, DEMO_PASSWORD);

    // If account doesn't exist, create it
    if (result.error && result.error.toLowerCase().includes("invalid")) {
      result = await signUpWithPassword(DEMO_EMAIL, DEMO_PASSWORD);

      if (!result.error) {
        // Sign in after creating
        result = await signInWithPassword(DEMO_EMAIL, DEMO_PASSWORD);
      }
    }

    setDemoLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      handleClose();
    }
  };

  const handleClose = () => {
    setEmail("");
    setPassword("");
    setError(null);
    setTab("signin");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[100] bg-text-primary/20 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-6"
          >
            <div className="w-full max-w-sm bg-background border border-border rounded-2xl shadow-lg overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-2">
                <h2 className="text-lg font-semibold text-text-primary tracking-tight">
                  {tab === "signin" ? "Welcome back" : "Create account"}
                </h2>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center
                             hover:bg-surface transition-colors cursor-pointer"
                >
                  <X size={14} className="text-text-secondary" />
                </button>
              </div>

              <div className="px-6 pb-6 pt-2">
                <p className="text-sm text-text-secondary mb-5">
                  Get 5 free credits to analyze your content.
                </p>

                {/* Demo Account Button */}
                <button
                  onClick={handleDemoLogin}
                  disabled={demoLoading}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5
                             rounded-xl bg-score-high-bg border border-score-high/20
                             text-sm font-semibold text-score-high
                             hover:bg-score-high hover:text-accent-text
                             transition-all duration-200 cursor-pointer mb-4
                             disabled:opacity-50 disabled:cursor-not-allowed"
                  id="demo-login-btn"
                >
                  {demoLoading ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <>
                      <Zap size={15} />
                      Try Demo Account
                    </>
                  )}
                </button>

                {/* Google */}
                <button
                  onClick={signInWithGoogle}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5
                             rounded-xl border border-border bg-surface-elevated
                             hover:bg-surface hover:border-border-hover
                             text-sm font-medium text-text-primary
                             transition-all duration-200 cursor-pointer mb-4"
                  id="google-sign-in"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Continue with Google
                </button>

                {/* Divider */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-text-tertiary">or use email</span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                {/* Tab Toggle */}
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-surface border border-border mb-4">
                  <button
                    onClick={() => { setTab("signin"); setError(null); }}
                    className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                      tab === "signin"
                        ? "bg-background text-text-primary shadow-sm border border-border"
                        : "text-text-tertiary hover:text-text-secondary border border-transparent"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => { setTab("signup"); setError(null); }}
                    className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
                      tab === "signup"
                        ? "bg-background text-text-primary shadow-sm border border-border"
                        : "text-text-tertiary hover:text-text-secondary border border-transparent"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                {/* Email + Password Form */}
                <form onSubmit={handleSubmit}>
                  <div className="relative mb-3">
                    <Mail
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border
                                 bg-surface-elevated text-sm text-text-primary
                                 placeholder:text-text-tertiary
                                 focus:outline-none focus:border-accent
                                 transition-colors"
                      id="email-input"
                      required
                    />
                  </div>
                  <div className="relative mb-3">
                    <Lock
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary"
                    />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={tab === "signup" ? "Create a password" : "Password"}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border
                                 bg-surface-elevated text-sm text-text-primary
                                 placeholder:text-text-tertiary
                                 focus:outline-none focus:border-accent
                                 transition-colors"
                      id="password-input"
                      required
                      minLength={6}
                    />
                  </div>
                  {error && (
                    <p className="text-xs text-score-low mb-3">{error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5
                               rounded-xl bg-accent text-accent-text text-sm font-semibold
                               hover:bg-accent-hover transition-colors cursor-pointer
                               disabled:opacity-50 disabled:cursor-not-allowed"
                    id="auth-submit"
                  >
                    {loading ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : tab === "signin" ? (
                      "Sign In"
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
