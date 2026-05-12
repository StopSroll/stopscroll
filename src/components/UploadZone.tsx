"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Image as ImageIcon,
  Sparkles,
  RotateCcw,
  Lock,
  AlertCircle,
} from "lucide-react";
import { PlatformSelector, type Platform } from "./PlatformSelector";
import { AnalysisResultsDashboard } from "./AnalysisResults";
import { useAuth } from "./AuthProvider";

type SessionState = "idle" | "uploaded" | "analyzing" | "done" | "error";

interface AnalysisData {
  neuroScore: number;
  emotionalValence: { primary: string; intensity: number; description: string };
  curiosityGap: { score: number; description: string };
  readability: { score: number; description: string };
  contrastPotential: { score: number; description: string };
  overallVerdict: string;
  improvements: string[];
}

export function UploadZone() {
  const { profile, refreshProfile } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [base64, setBase64] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("image/jpeg");
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [sessionState, setSessionState] = useState<SessionState>("idle");
  const [analysisResults, setAnalysisResults] = useState<AnalysisData | null>(null);
  const [creditsRemaining, setCreditsRemaining] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((f: File) => {
    if (!f.type.startsWith("image/")) return;
    if (f.size > 10 * 1024 * 1024) {
      alert("File must be under 10MB.");
      return;
    }
    setFile(f);
    setMimeType(f.type);
    setSessionState("uploaded");
    setErrorMessage(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);
      setBase64(dataUrl.split(",")[1]);
    };
    reader.readAsDataURL(f);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (sessionState !== "idle") return;
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    },
    [handleFile, sessionState]
  );

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (sessionState === "idle") setIsDragging(true);
    },
    [sessionState]
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  const resetSession = useCallback(() => {
    setFile(null);
    setPreview(null);
    setBase64(null);
    setPlatform(null);
    setSessionState("idle");
    setAnalysisResults(null);
    setErrorMessage(null);
    if (inputRef.current) inputRef.current.value = "";
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!file || !platform || !base64) return;

    if (profile && profile.credits < 1) {
      setErrorMessage("You're out of credits. More options coming soon!");
      return;
    }

    setSessionState("analyzing");
    setErrorMessage(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: base64, mimeType, platform }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 402) {
          setErrorMessage("Insufficient credits.");
        } else if (response.status === 429) {
          setErrorMessage(data.error || "AI service is busy. Please wait and retry.");
        } else {
          setErrorMessage(data.error || "Analysis failed.");
        }
        setSessionState("error");
        return;
      }

      setAnalysisResults(data.results);
      setCreditsRemaining(data.creditsRemaining);
      setSessionState("done");
      await refreshProfile();
    } catch {
      setErrorMessage("Network error. Please try again.");
      setSessionState("error");
    }
  }, [file, platform, base64, mimeType, profile, refreshProfile]);

  const canAnalyze = file && platform && (sessionState === "uploaded" || sessionState === "error");
  const isLocked = sessionState !== "idle";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl mx-auto"
      >
        {/* Drop Zone */}
        <AnimatePresence mode="wait">
          {!preview ? (
            <motion.div
              key="dropzone"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => inputRef.current?.click()}
              className={`
                relative group cursor-pointer rounded-2xl border-2 border-dashed
                transition-all duration-300 ease-out
                ${
                  isDragging
                    ? "border-accent bg-surface scale-[1.01]"
                    : "border-border hover:border-border-hover bg-surface-elevated/30 hover:bg-surface/60"
                }
              `}
              id="upload-dropzone"
            >
              <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-8">
                <motion.div
                  animate={isDragging ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-14 h-14 rounded-2xl bg-surface-elevated border border-border
                             flex items-center justify-center mb-6 shadow-sm
                             group-hover:shadow-md transition-shadow duration-300"
                >
                  <Upload
                    size={22}
                    className="text-text-tertiary group-hover:text-text-secondary transition-colors"
                  />
                </motion.div>

                <h3 className="text-base font-medium text-text-primary mb-2">
                  Drop your image here
                </h3>
                <p className="text-sm text-text-tertiary mb-4">
                  or{" "}
                  <span className="text-text-secondary font-medium underline underline-offset-2 decoration-border-hover">
                    browse files
                  </span>
                </p>
                <p className="text-xs text-text-tertiary">
                  PNG, JPG, or WebP · Max 10MB · One image per session
                </p>
              </div>

              <input
                ref={inputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleInputChange}
                className="hidden"
                id="file-input"
              />
            </motion.div>
          ) : (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-2xl border border-border bg-surface overflow-hidden"
              id="image-preview-container"
            >
              {isLocked && (
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5
                                px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-sm border border-border">
                  <Lock size={10} className="text-text-tertiary" />
                  <span className="text-[10px] font-medium text-text-tertiary uppercase tracking-wider">
                    Locked
                  </span>
                </div>
              )}

              <div className="relative aspect-video flex items-center justify-center p-6 bg-surface-elevated/50">
                <img
                  src={preview}
                  alt="Uploaded preview"
                  className="max-h-72 w-auto object-contain rounded-lg shadow-md"
                />
              </div>

              <div className="px-5 py-3 flex items-center gap-3 border-t border-border">
                <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-border flex items-center justify-center">
                  <ImageIcon size={14} className="text-text-tertiary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{file?.name}</p>
                  <p className="text-xs text-text-tertiary">
                    {file && (file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Platform Selector */}
        <div className="mt-6">
          <p className="text-xs text-text-tertiary text-center mb-3 font-medium uppercase tracking-widest">
            Target Platform
          </p>
          <PlatformSelector
            selected={platform}
            onSelect={setPlatform}
            disabled={sessionState === "analyzing" || sessionState === "done"}
          />
        </div>

        {/* Error */}
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center gap-2 justify-center text-sm text-score-low"
          >
            <AlertCircle size={15} />
            {errorMessage}
          </motion.div>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <AnimatePresence mode="wait">
            {sessionState === "analyzing" ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2.5 px-8 py-3 rounded-full
                           bg-accent text-accent-text text-sm font-semibold"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <Sparkles size={16} />
                </motion.div>
                Analyzing…
              </motion.div>
            ) : sessionState === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2.5 px-8 py-3 rounded-full
                           bg-score-high text-accent-text text-sm font-semibold"
              >
                ✓ Analysis Complete
              </motion.div>
            ) : (
              <motion.button
                key="analyze"
                initial={{ opacity: 0 }}
                animate={{ opacity: canAnalyze ? 1 : 0.4 }}
                transition={{ duration: 0.3 }}
                whileHover={canAnalyze ? { scale: 1.02 } : {}}
                whileTap={canAnalyze ? { scale: 0.98 } : {}}
                disabled={!canAnalyze}
                onClick={handleAnalyze}
                className={`flex items-center gap-2.5 px-8 py-3 rounded-full text-sm font-semibold
                  transition-all duration-200 ${
                    canAnalyze
                      ? "bg-accent text-accent-text shadow-md hover:shadow-lg cursor-pointer"
                      : "bg-border text-text-tertiary cursor-not-allowed"
                  }`}
                id="analyze-btn"
              >
                <Sparkles size={16} />
                Analyze · 1 Credit
              </motion.button>
            )}
          </AnimatePresence>

          {isLocked && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              onClick={resetSession}
              className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium
                         text-text-secondary border border-border hover:border-border-hover
                         hover:text-text-primary transition-all duration-200 cursor-pointer"
              id="reset-btn"
            >
              <RotateCcw size={14} />
              Start Over
            </motion.button>
          )}
        </div>

        {/* Credits note */}
        {profile && sessionState !== "done" && (
          <p className="text-center text-xs text-text-tertiary mt-4">
            {profile.credits} credit{profile.credits !== 1 ? "s" : ""} remaining
          </p>
        )}
      </motion.div>

      {/* Results Dashboard */}
      {sessionState === "done" && analysisResults && (
        <div className="w-full max-w-2xl mx-auto">
          <AnalysisResultsDashboard
            results={analysisResults}
            creditsRemaining={creditsRemaining}
          />
        </div>
      )}
    </>
  );
}
