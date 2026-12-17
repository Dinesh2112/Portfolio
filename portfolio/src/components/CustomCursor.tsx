"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";

const subscribeMedia = (cb: () => void) => {
  const mql = window.matchMedia("(hover: hover) and (pointer: fine)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

const getFinePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const getServerSnapshot = () => false;

export default function CustomCursor() {
  const enabled = useSyncExternalStore(subscribeMedia, getFinePointer, getServerSnapshot);
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  const variants = {
    default: {
      x: mousePosition.x - 14,
      y: mousePosition.y - 14,
      scale: 1,
      backgroundColor: "white",
      mixBlendMode: "difference" as const,
    },
    hover: {
      x: mousePosition.x - 32,
      y: mousePosition.y - 32,
      scale: 2.2,
      backgroundColor: "white",
      mixBlendMode: "difference" as const,
    },
  };

  return (
    <motion.div
      variants={variants}
      animate={isHovering ? "hover" : "default"}
      transition={{
        type: "spring",
        damping: 32,
        stiffness: 260,
        mass: 0.45,
      }}
      className="fixed top-0 left-0 w-7 h-7 rounded-full pointer-events-none z-[9999]"
      style={{ willChange: "transform" }}
      aria-hidden="true"
    />
  );
}
