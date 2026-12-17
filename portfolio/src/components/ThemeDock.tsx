"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

export interface Theme {
  id: string;
  name: string;
  color: string;
  glow: string;
  bgTint: string;
}

export const themes: Theme[] = [
  { id: "blue", name: "Electric Blue", color: "#2563EB", glow: "rgba(37,99,235,0.6)", bgTint: "#050a15" },
  { id: "purple", name: "Electric Purple", color: "#A855F7", glow: "rgba(168,85,247,0.6)", bgTint: "#0f0515" },
  { id: "emerald", name: "Neon Emerald", color: "#10B981", glow: "rgba(16,185,129,0.6)", bgTint: "#05120f" },
  { id: "crimson", name: "Crimson Red", color: "#EF4444", glow: "rgba(239,68,68,0.6)", bgTint: "#1a0505" },
];

interface ThemeDockProps {
  currentTheme: Theme;
  onSelectTheme: (theme: Theme) => void;
}

export default function ThemeDock({ currentTheme, onSelectTheme }: ThemeDockProps) {
  useEffect(() => {
    document.documentElement.style.setProperty("--theme-accent", currentTheme.color);
    document.documentElement.style.setProperty("--theme-bg-tint", currentTheme.bgTint);
    document.documentElement.style.setProperty("--theme-glow", currentTheme.glow);
  }, [currentTheme]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 bg-black/65 backdrop-blur-2xl border border-white/15 p-2 rounded-full shadow-2xl pointer-events-auto"
      role="group"
      aria-label="Theme color selector"
    >
      <span className="text-[10px] uppercase font-bold tracking-widest text-white/60 pl-3 pr-1 hidden sm:inline">
        Theme
      </span>
      <div className="flex items-center gap-2">
        {themes.map((t) => {
          const isActive = currentTheme.id === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onSelectTheme(t)}
              title={t.name}
              aria-label={`Switch to ${t.name} theme`}
              aria-pressed={isActive}
              className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110 active:scale-95 shadow-lg"
              style={{ backgroundColor: t.color }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-theme-ring"
                  className="absolute -inset-1.5 rounded-full border-2 border-white pointer-events-none shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
