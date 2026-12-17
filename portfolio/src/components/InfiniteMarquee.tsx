"use client";

import { useState } from "react";

export default function InfiniteMarquee({
  text,
  themeColor = "#ffffff",
}: {
  text: string;
  themeColor?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="marquee-pause-zone relative flex overflow-hidden whitespace-nowrap bg-black py-8 sm:py-10 border-y border-white/10 pointer-events-auto"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="animate-marquee-stream whitespace-nowrap items-center">
        {[0, 1].map((dup) => (
          <span
            key={dup}
            aria-hidden={dup === 1}
            className="text-[11vw] sm:text-[8vw] md:text-[6vw] font-black uppercase tracking-tighter cursor-pointer transition-[color,text-shadow] duration-300 pr-10"
            style={{
              color: hovered ? themeColor : "transparent",
              WebkitTextStroke: hovered ? "1px transparent" : "1px rgba(255,255,255,0.45)",
              textShadow: hovered ? `0 0 36px ${themeColor}66` : "none",
            }}
          >
            {text} &nbsp; {text} &nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}
