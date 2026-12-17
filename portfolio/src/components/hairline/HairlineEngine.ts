// Hairline isometric vector kernel primitives (adapted cleanly to TypeScript for React)
// Follows @lucasmarkes/hairline 2:1 isometric projection, rounded prism hulls, spring & lift-ease clocks.

export interface Camera {
  az: number;
  k: number;
  S: number;
  ox: number;
  oy: number;
  ca: number;
  sa: number;
  ck: number;
}

export interface RingSample {
  u: number;
  v: number;
  nu: number;
  nv: number;
}

export type Pt2 = [number, number];
export type Pt3 = [number, number, number];

export const r2 = (n: number): number => Math.round(n * 100) / 100;
export const clamp = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const rad = (deg: number): number => (deg * Math.PI) / 180;

export function Cam(azDeg = 45, k = 0.5, S = 1.6): Camera {
  const a = rad(azDeg);
  return {
    az: azDeg,
    k,
    S,
    ox: 200,
    oy: 166,
    ca: Math.cos(a),
    sa: Math.sin(a),
    ck: Math.sqrt(Math.max(0, 1 - k * k)),
  };
}

function rawProj(C: Camera, x: number, y: number, z: number): Pt2 {
  const rx = x * C.ca - y * C.sa;
  const ry = x * C.sa + y * C.ca;
  return [rx * C.S, (ry * C.k - z * C.ck) * C.S];
}

export function fit(C: Camera, points: Pt3[], cx = 200, cy = 166): void {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y, z] of points) {
    const [sx, sy] = rawProj(C, x, y, z);
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }
  C.ox = cx - (minX + maxX) / 2;
  C.oy = cy - (minY + maxY) / 2;
}

export function proj(C: Camera) {
  return (x: number, y: number, z: number): Pt2 => {
    const [sx, sy] = rawProj(C, x, y, z);
    return [r2(C.ox + sx), r2(C.oy + sy)];
  };
}

export function unproj(C: Camera, sx: number, sy: number, z = 0): Pt2 {
  const rx = (sx - C.ox) / C.S;
  const ry = ((sy - C.oy) / C.S + z * C.ck) / C.k;
  const x = rx * C.ca + ry * C.sa;
  const y = -rx * C.sa + ry * C.ca;
  return [x, y];
}

export function facing(C: Camera) {
  // Camera look vector in ground plane: (-sin(az), cos(az)) -> screen forward is +y after rotation
  return (q: RingSample): boolean => {
    const nyRot = q.nu * C.sa + q.nv * C.ca;
    return nyRot > 0;
  };
}

export function rrect(u0: number, v0: number, u1: number, v1: number, r: number, n = 4): RingSample[] {
  const w = u1 - u0;
  const h = v1 - v0;
  const radClamped = Math.max(0.2, Math.min(r, w / 2 - 0.01, h / 2 - 0.01));
  const pts: RingSample[] = [];
  const corners: Array<{ cx: number; cy: number; a0: number; a1: number }> = [
    { cx: u1 - radClamped, cy: v1 - radClamped, a0: 0, a1: Math.PI / 2 },
    { cx: u0 + radClamped, cy: v1 - radClamped, a0: Math.PI / 2, a1: Math.PI },
    { cx: u0 + radClamped, cy: v0 + radClamped, a0: Math.PI, a1: (3 * Math.PI) / 2 },
    { cx: u1 - radClamped, cy: v0 + radClamped, a0: (3 * Math.PI) / 2, a1: 2 * Math.PI },
  ];
  for (const c of corners) {
    for (let i = 0; i <= n; i++) {
      const a = lerp(c.a0, c.a1, i / n);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      pts.push({
        u: c.cx + radClamped * ca,
        v: c.cy + radClamped * sa,
        nu: ca,
        nv: sa,
      });
    }
  }
  return pts;
}

export function rings(x0: number, y0: number, x1: number, y1: number, r: number, b: number): [RingSample[], RingSample[]] {
  const outer = rrect(x0, y0, x1, y1, r, 4);
  const inner = rrect(x0 + b, y0 + b, x1 - b, y1 - b, Math.max(0.2, r - b), 4);
  return [outer, inner];
}

export function ringAt(P: (x: number, y: number, z: number) => Pt2, ring: RingSample[], z: number): Pt2[] {
  return ring.map((q) => P(q.u, q.v, z));
}

export function run(ring: RingSample[], keep: (q: RingSample) => boolean): RingSample[] {
  const n = ring.length;
  const mask = ring.map(keep);
  const firstFalse = mask.indexOf(false);
  if (firstFalse === -1) return ring;
  const out: RingSample[] = [];
  for (let offset = 1; offset <= n; offset++) {
    const idx = (firstFalse + offset) % n;
    if (mask[idx]) {
      out.push(ring[idx]);
    } else if (out.length > 0) {
      break;
    }
  }
  return out;
}

export function hull(points: Pt2[]): Pt2[] {
  if (points.length <= 3) return points;
  const sorted = [...points].sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  const cross = (o: Pt2, a: Pt2, b: Pt2) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Pt2[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper: Pt2[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

export function poly(pts: Pt2[]): string {
  if (pts.length === 0) return "";
  return "M" + pts.map((p) => `${r2(p[0])},${r2(p[1])}`).join("L") + "Z";
}

export function openPath(pts: Pt2[]): string {
  if (pts.length === 0) return "";
  return "M" + pts.map((p) => `${r2(p[0])},${r2(p[1])}`).join("L");
}

export function seg(a: Pt2, b: Pt2): string {
  return `M${r2(a[0])},${r2(a[1])}L${r2(b[0])},${r2(b[1])}`;
}

export function prism(
  P: (x: number, y: number, z: number) => Pt2,
  front: (q: RingSample) => boolean,
  ring: RingSample[],
  inner: RingSample[],
  z0: number,
  z1: number
): { sil: string; crease: string } {
  const bottom = ringAt(P, ring, z0);
  const top = ringAt(P, ring, z1);
  const silPts = hull(bottom.concat(top));
  const frontInner = run(inner, front);
  const creasePts = ringAt(P, frontInner, z1);
  return {
    sil: poly(silPts),
    crease: openPath(creasePts),
  };
}

// Springs (continuous pointer clock)
export interface SpringState {
  x: number;
  v: number;
  t: number;
  k: number;
  c: number;
  m: number;
  eps: number;
}

export function spring(x: number, opts?: Partial<Pick<SpringState, "k" | "c" | "m" | "eps">>): SpringState {
  return {
    x,
    v: 0,
    t: x,
    k: opts?.k ?? 100,
    c: opts?.c ?? 18,
    m: opts?.m ?? 1,
    eps: opts?.eps ?? 0.03,
  };
}

export function stepS(sp: SpringState, dt: number): boolean {
  const step = Math.min(dt, 0.05);
  const f = -sp.k * (sp.x - sp.t) - sp.c * sp.v;
  sp.v += (f / sp.m) * step;
  sp.x += sp.v * step;
  if (Math.abs(sp.x - sp.t) < sp.eps && Math.abs(sp.v) < sp.eps) {
    sp.x = sp.t;
    sp.v = 0;
    return false;
  }
  return true;
}

// Tweens (discrete selection clock: 700ms lift curve)
export function bezier(x1: number, y1: number, x2: number, y2: number) {
  return (t: number): number => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    for (let i = 0; i < 6; i++) {
      const xu = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u ** 2 * x2 + u ** 3;
      const dx = 3 * (1 - u) ** 2 * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u ** 2 * (1 - x2);
      if (Math.abs(dx) < 1e-6) break;
      u = clamp(u - (xu - t) / dx, 0, 1);
    }
    return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u ** 2 * y2 + u ** 3;
  };
}

export const EASE_LIFT = bezier(0.32, 0.72, 0, 1);

export interface TweenState {
  from: number;
  to: number;
  start: number;
  dur: number;
}

export function tween(v: number, dur = 700): TweenState {
  return { from: v, to: v, start: 0, dur };
}

export function tval(tw: TweenState, now: number): number {
  if (now <= tw.start) return tw.from;
  const elapsed = now - tw.start;
  if (elapsed >= tw.dur) return tw.to;
  return lerp(tw.from, tw.to, EASE_LIFT(elapsed / tw.dur));
}

export function tset(tw: TweenState, to: number, now: number, delay = 0): void {
  if (tw.to === to) return;
  tw.from = tval(tw, now);
  tw.to = to;
  tw.start = now + delay;
}

export function tdone(tw: TweenState, now: number): boolean {
  return now >= tw.start + tw.dur;
}
