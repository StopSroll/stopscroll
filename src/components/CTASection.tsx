"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { AuthModal } from "./AuthModal";

export function CTASection() {
  const { user } = useAuth();
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="text-center p-10 sm:p-14 rounded-3xl border border-border bg-surface/50 relative overflow-hidden"
          >
            {/* Background pattern */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, var(--text-primary) 1px, transparent 0)`,
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-text-primary italic tracking-tight mb-4">
                Ready to stop the scroll?
              </h2>
              <p className="text-base text-text-secondary max-w-md mx-auto mb-8 leading-relaxed">
                Start with 5 free credits. No credit card required. Analyze your
                first piece of content in under 30 seconds.
              </p>

              {user ? (
                <a
                  href="/dashboard"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full
                             bg-accent text-accent-text text-sm font-semibold
                             shadow-md hover:shadow-lg transition-shadow duration-300"
                  id="cta-dashboard"
                >
                  Go to Dashboard
                  <ArrowRight size={16} />
                </a>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowAuth(true)}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full
                             bg-accent text-accent-text text-sm font-semibold
                             shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                  id="cta-signup"
                >
                  Get started free
                  <ArrowRight size={16} />
                </motion.button>
              )}

              <p className="text-xs text-text-tertiary mt-5">
                5 free credits · No card needed · Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
}
