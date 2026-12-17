"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

export interface TabItem {
  id: string;
  label: string;
}

interface SmoothTabProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  activeColor?: string;
  layoutGroupId?: string;
}

const GLOW_SPRING = { stiffness: 180, damping: 24 };

export default function SmoothTab({
  tabs,
  activeTab,
  onChange,
  className = "",
  activeColor = "#3b82f6",
  layoutGroupId = "smooth-tab-pill",
}: SmoothTabProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);
  const glowOpacity = useSpring(0, GLOW_SPRING);

  const bgX = useTransform(normX, [0, 1], ["0%", "100%"]);
  const bgY = useTransform(normY, [0, 1], ["0%", "100%"]);
  const glowBackground = useTransform(
    [bgX, bgY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, ${activeColor}33, transparent 58%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width);
    normY.set((e.clientY - rect.top) / rect.height);
  };

  return (
    <div className={`relative flex items-center justify-center max-w-full min-w-0 ${className}`}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => glowOpacity.set(1)}
        onMouseLeave={() => {
          normX.set(0.5);
          normY.set(0.5);
          glowOpacity.set(0);
        }}
        className="relative flex items-center p-1 rounded-full bg-[var(--bg-surface)]/92 backdrop-blur-xl border border-[var(--hairline-strong)] shadow-[0_8px_28px_rgba(0,0,0,0.45)] max-w-full min-w-0 transition-[border-color] duration-200 hover:border-white/25"
      >
        <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none z-0">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              opacity: glowOpacity,
              background: glowBackground,
            }}
          />
        </div>

        <nav
          aria-label="Primary navigation"
          className="relative z-10 flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar max-w-full min-w-0"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChange(tab.id)}
                className="relative px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium whitespace-nowrap rounded-full shrink-0 transition-colors duration-150 cursor-pointer"
                style={{
                  color: isActive ? "#ffffff" : "var(--ink-secondary)",
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId={layoutGroupId}
                    className="absolute inset-0 rounded-full -z-10"
                    style={{ backgroundColor: activeColor }}
                    initial={false}
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
