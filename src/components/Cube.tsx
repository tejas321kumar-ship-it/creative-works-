"use client";

import { useEffect, useRef } from "react";

// A 4×4 Rubik's cube, the cube in our logo, drawn in CSS 3D.
// It starts scrambled and solves itself one layer turn at a time, holds, scrambles quickly, and solves again.
// Scrolling the page turns the whole cube. Visitors who prefer reduced motion see it solved and still.

type Mat = number[]; // 4×4, column-major, translation in half-cubie units
type Move = { axis: 0 | 1 | 2; layer: number; dir: 1 | -1 };
type Step = { kind: "move"; move: Move; dur: number } | { kind: "wait"; dur: number };

const U = 100; // cubie size in px before the stage scales it
const COORDS = [-3, -1, 1, 3];
// Face directions. CSS y points down, so "up" is -y.
const FACES = [
  { t: "rotateY(90deg)", axis: 0, sign: 1, color: "#c8102e" }, // right: red
  { t: "rotateY(-90deg)", axis: 0, sign: -1, color: "#e85a0c" }, // left: orange
  { t: "rotateX(90deg)", axis: 1, sign: -1, color: "#e9e9e4" }, // up: white
  { t: "rotateX(-90deg)", axis: 1, sign: 1, color: "#f2c300" }, // down: yellow
  { t: "", axis: 2, sign: 1, color: "#009b48" }, // front: green
  { t: "rotateY(180deg)", axis: 2, sign: -1, color: "#0046ad" }, // back: blue
] as const;

// The 56 outer cubies (the 8 hidden in the middle are skipped).
const CUBIES: number[][] = [];
for (const x of COORDS) for (const y of COORDS) for (const z of COORDS) {
  if (Math.abs(x) < 3 && Math.abs(y) < 3 && Math.abs(z) < 3) continue;
  CUBIES.push([x, y, z]);
}

const translate = (p: number[]): Mat => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, p[0], p[1], p[2], 1];

const rot = (axis: number, deg: number): Mat => {
  const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  if (axis === 0) return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
  if (axis === 1) return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
  return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
};

const mul = (a: Mat, b: Mat): Mat => {
  const o = new Array(16).fill(0);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
};

const css = (m: Mat) => {
  const o = m.slice();
  o[12] *= U / 2; o[13] *= U / 2; o[14] *= U / 2;
  return `matrix3d(${o.map((v) => +v.toFixed(5)).join(",")})`;
};

const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

const scramble = (n: number): Move[] => {
  const seq: Move[] = [];
  let prev = "";
  while (seq.length < n) {
    const axis = Math.floor(Math.random() * 3) as Move["axis"];
    const layer = COORDS[Math.floor(Math.random() * 4)];
    const key = `${axis}${layer}`;
    if (key === prev) continue;
    prev = key;
    seq.push({ axis, layer, dir: Math.random() < 0.5 ? 1 : -1 });
  }
  return seq;
};
const invert = (seq: Move[]): Move[] => seq.slice().reverse().map((m) => ({ ...m, dir: (m.dir * -1) as Move["dir"] }));

export default function Cube() {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const mats: Mat[] = CUBIES.map(translate);
    const paint = (i: number, m: Mat) => {
      const el = els.current[i];
      if (el) el.style.transform = css(m);
    };
    const turn = (m: Mat, mv: Move, deg: number) => mul(rot(mv.axis, mv.dir * deg), m);
    const inLayer = (mv: Move) => mats.map((m, i) => (Math.round(m[12 + mv.axis]) === mv.layer ? i : -1)).filter((i) => i >= 0);
    const apply = (mv: Move) => inLayer(mv).forEach((i) => (mats[i] = turn(mats[i], mv, 90).map(Math.round)));

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      if (scene.current) scene.current.style.transform = "rotateX(-26deg) rotateY(-36deg)";
      return;
    }

    // Start scrambled, so the first thing a visitor sees is the cube solving itself.
    let mix = scramble(22);
    mix.forEach(apply);
    mats.forEach((m, i) => paint(i, m));

    const SOLVE = 720, MIX = 240;
    let plan: Step[] = [{ kind: "wait", dur: 700 }, ...invert(mix).map((move) => ({ kind: "move" as const, move, dur: SOLVE }))];
    const nextCycle = (): Step[] => {
      mix = scramble(22);
      return [
        { kind: "wait", dur: 3200 },
        ...mix.map((move) => ({ kind: "move" as const, move, dur: MIX })),
        { kind: "wait", dur: 900 },
        ...invert(mix).map((move) => ({ kind: "move" as const, move, dur: SOLVE })),
      ];
    };

    let step: (Step & { start: number; idx: number[] }) | null = null;
    let visible = true;
    let last = performance.now();
    let raf = 0;

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (stage.current) io.observe(stage.current);

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = now - last;
      last = now;
      if (!visible) {
        if (step) step.start += dt; // pause off-screen
        return;
      }

      // The whole cube: a slow sway, turned further as the page scrolls.
      const y = window.scrollY;
      if (scene.current)
        scene.current.style.transform = `rotateX(${-24 - Math.min(y, 900) * 0.012}deg) rotateY(${-36 + y * 0.16 + Math.sin(now / 3200) * 9}deg)`;

      if (!step) {
        if (!plan.length) plan = nextCycle();
        const s = plan.shift()!;
        step = { ...s, start: now, idx: s.kind === "move" ? inLayer(s.move) : [] };
      }
      const p = Math.min(1, (now - step.start) / step.dur);
      if (step.kind === "move") {
        const mv = step.move;
        if (p < 1) step.idx.forEach((i) => paint(i, turn(mats[i], mv, 90 * ease(p))));
        else {
          step.idx.forEach((i) => {
            mats[i] = turn(mats[i], mv, 90).map(Math.round);
            paint(i, mats[i]);
          });
        }
      }
      if (p >= 1) step = null;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <div className="cube-stage" ref={stage} aria-hidden="true">
      <div className="cube-scale">
        <div className="cube-scene" ref={scene}>
          {CUBIES.map((p, i) => (
            <div className="cubie" key={i} ref={(el) => { els.current[i] = el; }} style={{ transform: css(translate(p)) }}>
              {FACES.map((f, k) => {
                const outer = p[f.axis] === 3 * f.sign;
                return (
                  <i
                    key={k}
                    className={outer ? "cf s" : "cf"}
                    style={{ transform: `${f.t} translateZ(${U / 2}px)`, ...(outer ? ({ "--c": f.color } as React.CSSProperties) : {}) }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
