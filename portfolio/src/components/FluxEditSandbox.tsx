"use client";

import { useState } from "react";
import { Check, Code2, Copy, Eye, ArrowUpDown, Terminal } from "lucide-react";

type NodeId = "heading" | "badge" | "button";

export default function FluxEditSandbox({ themeColor }: { themeColor: string }) {
  const [viewMode, setViewMode] = useState<"visual" | "ast">("visual");
  const [selected, setSelected] = useState<NodeId>("heading");
  const [headingText, setHeadingText] = useState("Visual AST Sync");
  const [roundedPill, setRoundedPill] = useState(false);
  const [swappedOrder, setSwappedOrder] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const escapedText = headingText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const btnRadiusClass = roundedPill ? "rounded-full" : "rounded-lg";

  const generatedJSX = `// Synced directly to disk by flux-edit (0 KB prod overhead)
export function HeroCard() {
  return (
    <section className="p-6 bg-zinc-950 border border-white/10">
      <span className="text-xs font-mono">npm: flux-edit</span>
      ${
        swappedOrder
          ? `<button className="px-4 py-2 ${btnRadiusClass}">Deploy</button>
      <h2 className="text-xl font-bold">${escapedText}</h2>`
          : `<h2 className="text-xl font-bold">${escapedText}</h2>
      <button className="px-4 py-2 ${btnRadiusClass}">Deploy</button>`
      }
    </section>
  );
}`;

  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText("npm i flux-edit");
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between bg-[#090b10] select-none">
      {/* Top Bar: npm package badge + Visual / AST Diff toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
        <button
          type="button"
          onClick={copyInstall}
          className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-white/15 bg-black/60 font-mono text-xs text-white/85 hover:border-white/35 transition-colors cursor-pointer"
          title="Copy npm install command"
        >
          <Terminal className="w-3.5 h-3.5" style={{ color: themeColor }} strokeWidth={1.6} />
          <span>npm i flux-edit</span>
          {copiedCmd ? (
            <Check className="w-3 h-3 text-emerald-400" strokeWidth={2} />
          ) : (
            <Copy className="w-3 h-3 text-white/50" strokeWidth={1.5} />
          )}
        </button>

        <div className="flex items-center rounded-lg border border-white/15 bg-black/60 p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("visual")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              viewMode === "visual"
                ? "bg-white/15 text-white"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
            Editor
          </button>
          <button
            type="button"
            onClick={() => setViewMode("ast")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              viewMode === "ast"
                ? "bg-white/15 text-white"
                : "text-white/50 hover:text-white/80"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            AST Sync
          </button>
        </div>
      </div>

      {/* Interactive Canvas or Live Babel JSX Source */}
      <div className="flex-1 p-4 sm:p-6 arch-grid flex items-center justify-center min-h-[250px]">
        {viewMode === "visual" ? (
          <div className="w-full max-w-md rounded-xl border border-white/15 bg-[#0f131d] p-5 space-y-4 shadow-xl">
            <div
              onClick={() => setSelected("badge")}
              className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md font-mono text-[11px] text-white/75 bg-white/5 cursor-pointer"
              style={{
                outline: selected === "badge" ? `1.5px solid ${themeColor}` : "none",
              }}
            >
              <span>AST Node: HeroCard.tsx</span>
            </div>

            <div className="flex flex-col gap-3">
              {swappedOrder ? (
                <>
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelected("button")}
                      className={`px-4 py-2 text-xs font-bold text-white cursor-pointer transition-transform active:scale-95 ${btnRadiusClass}`}
                      style={{
                        backgroundColor: themeColor,
                        outline: selected === "button" ? "2px solid #ffffff" : "none",
                        outlineOffset: "2px",
                      }}
                    >
                      Sync to Disk
                    </button>
                  </div>
                  <input
                    type="text"
                    value={headingText}
                    onFocus={() => setSelected("heading")}
                    onChange={(e) => setHeadingText(e.target.value)}
                    aria-label="Inline editable heading text"
                    className="w-full bg-black/40 border border-white/15 rounded-lg px-3 py-2 font-bold text-lg sm:text-xl text-white focus:outline-none"
                    style={{
                      borderColor: selected === "heading" ? themeColor : undefined,
                    }}
                  />
                </>
              ) : (
                <>
                  <input
                    type="text"
                    value={headingText}
                    onFocus={() => setSelected("heading")}
                    onChange={(e) => setHeadingText(e.target.value)}
                    aria-label="Inline editable heading text"
                    className="w-full bg-black/40 border border-white/15 rounded-lg px-3 py-2 font-bold text-lg sm:text-xl text-white focus:outline-none"
                    style={{
                      borderColor: selected === "heading" ? themeColor : undefined,
                    }}
                  />
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelected("button")}
                      className={`px-4 py-2 text-xs font-bold text-white cursor-pointer transition-transform active:scale-95 ${btnRadiusClass}`}
                      style={{
                        backgroundColor: themeColor,
                        outline: selected === "button" ? "2px solid #ffffff" : "none",
                        outlineOffset: "2px",
                      }}
                    >
                      Sync to Disk
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <pre className="w-full max-w-md rounded-xl border border-white/15 bg-black/90 p-4 font-mono text-[11px] sm:text-xs text-white/90 overflow-x-auto leading-relaxed">
            <code>{generatedJSX}</code>
          </pre>
        )}
      </div>

      {/* Bottom Live Reconciliation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-t border-white/10 bg-white/[0.03]">
        <span className="font-mono text-[11px] text-white/55">
          Selected: <span className="text-white">{selected}</span> · 27/27 tests passing
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRoundedPill((r) => !r)}
            className="px-2.5 py-1 rounded-md border border-white/15 bg-black/50 font-mono text-[11px] text-white/80 hover:border-white/35 cursor-pointer"
          >
            {roundedPill ? "rounded-full" : "rounded-lg"}
          </button>
          <button
            type="button"
            onClick={() => setSwappedOrder((s) => !s)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-white/15 bg-black/50 font-mono text-[11px] text-white/80 hover:border-white/35 cursor-pointer"
          >
            <ArrowUpDown className="w-3 h-3" strokeWidth={1.6} />
            Reorder AST
          </button>
        </div>
      </div>
    </div>
  );
}
