"use client";
import { useEffect, useRef, useState } from "react";
import { loopWhileVisible, wantsStill } from "./screen";

const COUNT = 15000;
const RAMP = " .:-=+*#%@";
const names = ["Lock", "Key", "Shield"] as const;
type Shape = Float32Array; // x, y, z, normal x, normal y, normal z

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function build(point: () => number[]): Shape {
  const out = new Float32Array(COUNT * 6);
  for (let i = 0; i < COUNT; i++) out.set(point(), i * 6);
  return out;
}

function box(cx: number, cy: number, w: number, h: number, d: number): number[] {
  const areas = [h * d, w * d, w * h];
  let pick = Math.random() * (areas[0] + areas[1] + areas[2]);
  const axis = pick < areas[0] ? 0 : (pick -= areas[0]) < areas[1] ? 1 : 2;
  const side = Math.random() < 0.5 ? -1 : 1;
  const p = [rand(-w, w), rand(-h, h), rand(-d, d)], n = [0, 0, 0];
  p[axis] = side * [w, h, d][axis];
  n[axis] = side;
  return [p[0] + cx, p[1] + cy, p[2], ...n];
}

function ring(cx: number, cy: number, R: number, r: number, from: number, to: number): number[] {
  const a = rand(from, to), b = rand(0, Math.PI * 2);
  const nx = Math.cos(b) * Math.cos(a), ny = Math.cos(b) * Math.sin(a), nz = Math.sin(b);
  return [cx + R * Math.cos(a) + r * nx, cy + R * Math.sin(a) + r * ny, r * nz, nx, ny, nz];
}

const lock = () => build(() => {
  const roll = Math.random();
  if (roll < 0.26) return ring(0, 0.3, 0.46, 0.13, 0, Math.PI);
  if (roll < 0.34) {
    const a = rand(0, Math.PI * 2), side = Math.random() < 0.5 ? -1 : 1;
    return [side * 0.46 + 0.13 * Math.cos(a), rand(0.05, 0.3), 0.13 * Math.sin(a), Math.cos(a), 0, Math.sin(a)];
  }
  for (;;) {
    const p = box(0, -0.45, 0.78, 0.55, 0.3);
    const keyhole = Math.hypot(p[0], p[1] + 0.33) < 0.15 || (Math.abs(p[0]) < 0.06 && p[1] < -0.33 && p[1] > -0.74);
    if (!keyhole || Math.abs(p[5]) < 1) return p;
  }
});

const key = () => build(() => {
  const roll = Math.random();
  if (roll < 0.45) return ring(-0.72, 0, 0.36, 0.13, 0, Math.PI * 2);
  if (roll < 0.78) {
    const a = rand(0, Math.PI * 2);
    return [rand(-0.26, 1.1), 0.12 * Math.cos(a), 0.12 * Math.sin(a), 0, Math.cos(a), Math.sin(a)];
  }
  return roll < 0.9 ? box(0.98, -0.26, 0.1, 0.2, 0.09) : box(0.62, -0.22, 0.09, 0.15, 0.09);
});

const shield = () => build(() => {
  for (;;) {
    const x = rand(-0.85, 0.85), y = rand(-1.1, 0.9);
    const half = y > 0.1 ? 0.85 : 0.85 * Math.sqrt(Math.max(0, 1 - Math.pow((0.1 - y) / 1.2, 1.7)));
    if (Math.abs(x) > half) continue;
    const side = Math.random() < 0.5 ? -1 : 1, u = x / 0.85;
    // A tick cut out of the front.
    const near = (ax: number, ay: number, bx: number, by: number) => {
      const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
      return Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) < 0.085;
    };
    if (near(-0.36, -0.08, -0.08, -0.36) || near(-0.08, -0.36, 0.42, 0.28)) continue;
    const l = Math.hypot(u * 0.7, 0.25, 1);
    return [x, y, side * (0.1 + 0.24 * (1 - u * u)), (u * 0.7) / l, 0.25 / l, side / l];
  }
});

const makers = [lock, key, shield];

/** A turning solid drawn entirely in characters. Choosing another shape makes every character travel to it. */
export default function AsciiShapes() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(0);
  const redraw = useRef<(() => void) | null>(null);
  const [chosen, setChosen] = useState(0);

  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext("2d")!;
    const still = wantsStill();
    const shapes: (Shape | undefined)[] = [];
    const shapeOf = (i: number) => (shapes[i] ??= makers[i]());
    const now = shapeOf(0).slice();
    let cols = 0, rows = 0, cell = 10, line = 12, side = 0;
    let depth = new Float32Array(0), light = new Float32Array(0);
    let turn = 0.45, lean = 0, leanTo = 0, spin = 0, clock = 0, elapsed = 0;

    const fit = () => {
      side = el.clientWidth;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      el.width = el.height = Math.round(side * density);
      cell = Math.max(5.5, side / 74);
      line = cell * 1.55;
      cols = Math.floor(side / cell);
      rows = Math.floor(side / line);
      depth = new Float32Array(cols * rows);
      light = new Float32Array(cols * rows);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.font = `700 ${line * 0.95}px ui-monospace, Consolas, Menlo, monospace`;
      ctx.textBaseline = "top";
      draw();
    };

    const draw = () => {
      depth.fill(-9);
      light.fill(0);
      const c = Math.cos(turn), s = Math.sin(turn), cl = Math.cos(lean), sl = Math.sin(lean);
      for (let i = 0; i < now.length; i += 6) {
        const x = now[i] * c + now[i + 2] * s, z0 = now[i + 2] * c - now[i] * s;
        const y = now[i + 1] * cl - z0 * sl, z = now[i + 1] * sl + z0 * cl;
        const near = 3.4 / (3.4 - z);
        const col = Math.floor((0.5 + x * near * 0.4) * cols), row = Math.floor((0.5 - y * near * 0.4) * rows);
        if (col < 0 || row < 0 || col >= cols || row >= rows) continue;
        const at = row * cols + col;
        if (z <= depth[at]) continue;
        depth[at] = z;
        const nx = now[i + 3] * c + now[i + 5] * s, nz0 = now[i + 5] * c - now[i + 3] * s;
        const ny = now[i + 4] * cl - nz0 * sl, nz = now[i + 4] * sl + nz0 * cl;
        light[at] = Math.min(1, Math.max(0.12, nx * -0.35 + ny * 0.5 + nz * 0.8));
      }
      ctx.clearRect(0, 0, side, side);
      // One colour at a time, so the canvas changes state four times and not thousands.
      ["#4a6b86", "#8fb4cb", "#ffd21f", "#fff3b8"].forEach((colour, band) => {
        ctx.fillStyle = colour;
        for (let at = 0; at < light.length; at++) {
          const v = light[at];
          if (v && Math.min(3, Math.floor(v * 4)) === band) ctx.fillText(RAMP[Math.ceil(v * 9)], (at % cols) * cell, Math.floor(at / cols) * line);
        }
      });
    };

    const resized = new ResizeObserver(fit);
    resized.observe(el);
    if (still) {
      redraw.current = () => { now.set(shapeOf(target.current)); draw(); };
      return () => resized.disconnect();
    }

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      leanTo = ((e.clientY - r.top) / r.height - 0.5) * 0.9;
      spin = ((e.clientX - r.left) / r.width - 0.5) * 1.6;
    };
    const leave = () => { leanTo = spin = 0; };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerleave", leave);
    const stop = loopWhileVisible(el, (dt) => {
      const to = shapeOf(target.current), ease = 1 - Math.exp(-dt * 5);
      for (let i = 0; i < now.length; i++) now[i] += (to[i] - now[i]) * ease;
      // It sways from side to side and never turns edge-on, so the shape always reads.
      clock += dt;
      turn += (Math.sin(clock * 0.8) * 0.7 + spin - turn) * Math.min(1, dt * 4);
      lean += (leanTo - lean) * ease;
      // Thirty frames a second is plenty for characters, and halves the work.
      elapsed += dt;
      if (elapsed < 1 / 31) return;
      elapsed = 0;
      draw();
    });
    return () => {
      stop();
      resized.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const choose = (i: number) => {
    target.current = i;
    setChosen(i);
    redraw.current?.();
  };

  return (
    <div>
      <canvas ref={canvas} role="img" aria-label={`A turning ${names[chosen].toLowerCase()} drawn in text characters`} className="block aspect-square w-full cursor-pointer" onClick={() => choose((chosen + 1) % names.length)} />
      <div className="mt-2 flex flex-wrap justify-center gap-2" role="group" aria-label="Shape">
        {names.map((name, i) => (
          <button key={name} type="button" aria-pressed={chosen === i} onClick={() => choose(i)} className="btn min-h-[44px] bg-ink-soft px-5 py-2 text-white hover:bg-white hover:text-ink aria-pressed:bg-sun aria-pressed:text-ink">
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
