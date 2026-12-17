"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cam,
  facing,
  fit,
  openPath,
  prism,
  proj,
  RingSample,
  rings,
  tdone,
  tset,
  tval,
  tween,
  TweenState,
  Pt2,
} from "./HairlineEngine";

interface ServiceNode {
  id: string;
  label: string;
  meta: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  cx: number;
  cy: number;
  baseZ: number;
  restZ: number;
  ring: RingSample[];
  inner: RingSample[];
  tw: TweenState;
  silEl: SVGPathElement | null;
  crEl: SVGPathElement | null;
  dots: SVGElement[];
  drawn: number;
}

const NODES_META = [
  { id: "edge", label: "Next.js Edge", meta: "WebRTC Client · SSR", gx: 0, gy: 0, restZ: 14 },
  { id: "auth", label: "Auth Service", meta: "Email-Primary JWT", gx: 1, gy: 0, restZ: 20 },
  { id: "signal", label: "API & Signaling", meta: "30+ REST & P2P Rooms", gx: 0, gy: 1, restZ: 24 },
  { id: "db", label: "Audit Cluster", meta: "PostgreSQL · Audit Logs", gx: 1, gy: 1, restZ: 16 },
];

export default function ZroothArchitectureFigure() {
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [activeId, setActiveId] = useState<string>("signal");
  const [readout, setReadout] = useState("API & Signaling · 30+ REST & P2P Rooms");

  const selectFnRef = useRef<((id: string) => void) | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const stage = stageRef.current;
    if (!svg || !stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const C = Cam(45, 0.5, 1.5);
    const SIZE = 44;
    const GAP = 22;
    const EXT = SIZE * 2 + GAP;
    const LIFT_MAX = 42;

    fit(
      C,
      [
        [-10, -10, -6],
        [EXT + 10, EXT + 10, -6],
        [EXT + 10, -10, -6],
        [-10, EXT + 10, -6],
        [0, 0, LIFT_MAX + 6],
      ],
      200,
      166
    );
    const P = proj(C);
    const front = facing(C);

    svg.replaceChildren();
    const ns = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string>, parent: Element) => {
      const el = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      parent.appendChild(el);
      return el;
    };

    const g = mk("g", {}, svg);

    // Base plinth
    const [pr, pi] = rings(-10, -10, EXT + 10, EXT + 10, 9, 2.4);
    const plinth = prism(P, front, pr, pi, -6, 0);
    const plinthG = mk("g", {}, g);
    mk("path", { d: plinth.sil, class: "sil" }, plinthG);
    mk("path", { d: plinth.crease, class: "nf lo" }, plinthG);

    // Dashed routing guides on the ground plane (painted BEFORE solids per Rule 06)
    const links: Array<{ from: string; to: string; el: SVGPathElement }> = [];
    const linkPairs: Array<[number, number]> = [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [1, 2],
    ];
    for (const [aIdx, bIdx] of linkPairs) {
      const a = NODES_META[aIdx];
      const b = NODES_META[bIdx];
      const d = openPath([
        P(a.gx * (SIZE + GAP) + SIZE / 2, a.gy * (SIZE + GAP) + SIZE / 2, 0.5),
        P(b.gx * (SIZE + GAP) + SIZE / 2, b.gy * (SIZE + GAP) + SIZE / 2, 0.5),
      ]);
      const el = mk("path", { d, class: "dash" }, g) as unknown as SVGPathElement;
      links.push({ from: a.id, to: b.id, el });
    }

    // Build nodes sorted back-to-front by (gx + gy)
    const ordered = [...NODES_META].sort((a, b) => a.gx + a.gy - (b.gx + b.gy));
    const nodes: ServiceNode[] = ordered.map((m) => {
      const x0 = m.gx * (SIZE + GAP);
      const y0 = m.gy * (SIZE + GAP);
      const x1 = x0 + SIZE;
      const y1 = y0 + SIZE;
      const [ring, inner] = rings(x0, y0, x1, y1, 6, 1.8);
      const nodeG = mk("g", {}, g);
      const silEl = mk("path", { class: "sil" }, nodeG) as unknown as SVGPathElement;
      const crEl = mk("path", { class: "nf lo" }, nodeG) as unknown as SVGPathElement;
      const dots: SVGElement[] = [];
      for (let k = 0; k < 4; k++) {
        dots.push(mk("circle", { r: "1.4", class: "dot off" }, nodeG));
      }
      return {
        id: m.id,
        label: m.label,
        meta: m.meta,
        x0,
        y0,
        x1,
        y1,
        cx: (x0 + x1) / 2,
        cy: (y0 + y1) / 2,
        baseZ: 0,
        restZ: m.restZ,
        ring,
        inner,
        tw: tween(m.id === "signal" ? LIFT_MAX : m.restZ, 700),
        silEl,
        crEl,
        dots,
        drawn: NaN,
      };
    });

    // Resting hit targets (Screen coordinates of resting center, Rule 01)
    const restScreenCenters: Array<{ id: string; pt: Pt2; meta: typeof NODES_META[number] }> =
      NODES_META.map((m) => ({
        id: m.id,
        pt: P(m.gx * (SIZE + GAP) + SIZE / 2, m.gy * (SIZE + GAP) + SIZE / 2, m.restZ * 0.6),
        meta: m,
      }));

    let selectedId = "signal";
    let rafId = 0;
    let isVisible = true;

    const drawNode = (n: ServiceNode, now: number) => {
      const h = reducedMotion ? n.tw.to : tval(n.tw, now);
      const isSelected = n.id === selectedId;
      n.silEl?.classList.toggle("hi", isSelected);
      n.dots.forEach((d, k) => {
        d.setAttribute(
          "class",
          isSelected ? (k < 3 ? "dot" : "dot m") : k === 0 ? "dot m" : "dot off"
        );
        const [sx, sy] = P(n.x0 + 9 + k * 6.5, n.y0 + 9, h);
        d.setAttribute("cx", String(sx));
        d.setAttribute("cy", String(sy));
      });
      if (h === n.drawn) return;
      n.drawn = h;
      const p = prism(P, front, n.ring, n.inner, n.baseZ, h);
      n.silEl?.setAttribute("d", p.sil);
      n.crEl?.setAttribute("d", p.crease);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible) return;
      let active = false;
      for (const n of nodes) {
        drawNode(n, now);
        if (!reducedMotion && !tdone(n.tw, now)) active = true;
      }
      if (active) rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!isVisible || rafId) return;
      rafId = requestAnimationFrame(tick);
    };

    const chooseNode = (id: string) => {
      selectedId = id;
      setActiveId(id);
      const chosen = nodes.find((n) => n.id === id);
      if (!chosen) return;
      setReadout(`${chosen.label} · ${chosen.meta}`);

      const now = performance.now();
      for (const n of nodes) {
        const dist = Math.hypot(n.cx - chosen.cx, n.cy - chosen.cy) / (SIZE + GAP);
        const delay = Math.round(dist * 45);
        tset(n.tw, n.id === id ? LIFT_MAX : n.restZ, now, delay);
      }
      for (const l of links) {
        const connected = l.from === id || l.to === id;
        l.el.setAttribute("class", connected ? "dash hi" : "dash");
      }
      wake();
    };

    selectFnRef.current = chooseNode;

    // Initial paint
    const initNow = performance.now();
    for (const n of nodes) drawNode(n, initNow);
    for (const l of links) {
      l.el.setAttribute("class", l.from === "signal" || l.to === "signal" ? "dash hi" : "dash");
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      const vx = ((e.clientX - rect.left) / rect.width) * 400;
      const vy = ((e.clientY - rect.top) / rect.height) * 320;
      let bestId = selectedId;
      let bestDist = Infinity;
      for (const rc of restScreenCenters) {
        const d = Math.hypot(vx - rc.pt[0], vy - rc.pt[1]);
        if (d < bestDist && d < 62) {
          bestDist = d;
          bestId = rc.id;
        }
      }
      if (bestId !== selectedId) chooseNode(bestId);
    };

    svg.addEventListener("pointermove", onPointerMove);
    svg.addEventListener("pointerdown", onPointerMove);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) wake();
    });
    observer.observe(stage);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      svg.removeEventListener("pointermove", onPointerMove);
      svg.removeEventListener("pointerdown", onPointerMove);
      svg.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative w-full h-full flex flex-col justify-between bg-[var(--bg-surface)] select-none"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--hairline)] bg-[var(--bg-raised)]/40">
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          Microservice Topology
        </span>
        <span className="font-mono text-xs text-[var(--theme-accent)] truncate max-w-[62%]">
          {readout}
        </span>
      </div>

      <div className="relative flex-1 min-h-[260px] arch-grid flex items-center justify-center">
        <svg
          ref={svgRef}
          viewBox="0 0 400 320"
          className="hl-stage w-full h-full max-h-[340px] touch-none cursor-pointer"
          role="img"
          aria-label="Interactive isometric microservice topology diagram for Zrooth-Jobs"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-3 border-t border-[var(--hairline)] bg-[var(--bg-raised)]/40">
        {NODES_META.map((node) => {
          const isActive = activeId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => selectFnRef.current?.(node.id)}
              className={`px-2.5 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                isActive
                  ? "border-[var(--theme-accent)] bg-[var(--theme-accent-soft)] text-[var(--ink-primary)]"
                  : "border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              <span className="block font-mono text-[11px] font-medium truncate">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
