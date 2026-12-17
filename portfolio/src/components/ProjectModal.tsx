"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Cpu, Layers, ServerCrash, X } from "lucide-react";

export interface ProjectData {
  id: string;
  title: string;
  role: string;
  desc: string;
  tech: string[];
  live?: string;
  npmUrl?: string;
  github?: string;
  image?: string;
  domainLabel?: string;
  statusNote?: string;
  kind: "screenshot" | "sandbox" | "hairline";
  details?: {
    overview: string;
    architecture: string[];
    features: string[];
  };
}

interface ProjectModalProps {
  project: ProjectData | null;
  themeColor: string;
  onClose: () => void;
}

export default function ProjectModal({ project, themeColor, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "features">("overview");

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  const details = project.details ?? {
    overview: project.desc,
    architecture: [],
    features: [],
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6 pointer-events-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/75 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-3xl max-h-[88dvh] bg-[var(--bg-surface)] border border-[var(--hairline-strong)] rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col z-10"
        >
          {/* Top Bar */}
          <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[var(--hairline)] bg-[var(--bg-raised)]/50">
            <div className="min-w-0">
              <span className="font-mono text-xs block mb-1" style={{ color: themeColor }}>
                {project.role}
              </span>
              <h2
                id="modal-project-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]"
              >
                {project.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="w-9 h-9 rounded-full border border-[var(--hairline-strong)] flex items-center justify-center text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-raised)] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1">
            {project.statusNote && (
              <div className="flex items-start gap-3 p-3.5 rounded-xl border border-[var(--hairline-strong)] bg-[var(--bg-raised)] text-sm text-[var(--ink-secondary)]">
                <ServerCrash className="w-4 h-4 mt-0.5 shrink-0" style={{ color: themeColor }} strokeWidth={1.5} />
                <span>{project.statusNote}</span>
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-1.5 border-b border-[var(--hairline)] pb-3 overflow-x-auto no-scrollbar">
              {(["overview", "architecture", "features"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === tab
                      ? "bg-[var(--bg-raised)] text-[var(--ink-primary)] border border-[var(--hairline-strong)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-secondary)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "overview" && (
              <div className="space-y-6">
                <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed">
                  {details.overview}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 rounded-lg border border-[var(--hairline)] bg-[var(--bg-raised)] font-mono text-xs text-[var(--ink-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "architecture" && (
              <div className="space-y-3">
                {details.architecture.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[var(--hairline)] bg-[var(--bg-raised)]/60"
                  >
                    <Layers className="w-4 h-4 mt-1 shrink-0" style={{ color: themeColor }} strokeWidth={1.5} />
                    <span className="text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "features" && (
              <div className="space-y-3">
                {details.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[var(--hairline)] bg-[var(--bg-raised)]/60"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-1 shrink-0" style={{ color: themeColor }} strokeWidth={1.5} />
                    <span className="text-sm sm:text-base text-[var(--ink-primary)] leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-[var(--hairline)] bg-[var(--bg-raised)]/50">
            <div className="flex flex-wrap items-center gap-3">
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: themeColor }}
                >
                  Open Live Site
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--hairline)] font-mono text-xs text-[var(--ink-muted)]">
                  <Cpu className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Live deployment paused
                </span>
              )}
              {project.npmUrl && (
                <a
                  href={project.npmUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl border border-[var(--hairline-strong)] font-medium text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
                >
                  npm Package ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--hairline-strong)] font-medium text-sm text-[var(--ink-primary)] hover:bg-[var(--bg-raised)] transition-colors"
                >
                  Source on GitHub
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
