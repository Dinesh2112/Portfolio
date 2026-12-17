"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 16) + 12;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
          document.body.style.overflow = "";
        }, 280);
      } else {
        setProgress(currentProgress);
      }
    }, 65);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[99999] bg-[#0a0a0c] flex flex-col items-center justify-center text-white pointer-events-none"
        >
          <div className="w-full text-center px-4">
            <span className="block text-[22vw] md:text-[18vw] font-black tracking-tighter leading-none tabular-nums">
              {progress}%
            </span>
          </div>

          <div className="absolute bottom-8 sm:bottom-14 inset-x-6 sm:inset-x-14 flex items-center justify-between gap-4">
            <span className="text-xs sm:text-base font-bold uppercase tracking-widest font-mono text-neutral-400">
              Loading Portfolio
            </span>
            <div className="w-32 sm:w-64 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#2563EB]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
