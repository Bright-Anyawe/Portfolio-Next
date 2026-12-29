"use client";
import { useEffect, useRef } from "react";
import { land } from "./land";
import { loopWhileVisible, wantsStill } from "./screen";

type Vec = [number, number, number];
const RAD = Math.PI / 180;
const at = (lon: number, lat: number): Vec => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

const TEMA = at(0, 5.7);
// Places a message can come from, not a list of offices or clients.
const reach = [at(-0.1, 51.5), at(-74, 40.7), at(-46.6, -23.5), at(36.8, -1.3), at(55.3, 25.2), at(103.8, 1.3), at(18.4, -33.9), at(-79.4, 43.7)];

function isLand(lon: number, lat: number) {
  return land.some((shape) => {
    let inside = false;
    for (let i = 0, j = shape.length - 2; i < shape.length; j = i, i += 2) {
      const y1 = shape[i + 1], y2 = shape[j + 1];
      if (y1 > lat !== y2 > lat && lon < ((shape[j] - shape[i]) * (lat - y1)) / (y2 - y1) + shape[i]) inside = !inside;
    }
    return inside;
  });
}

/** Evenly spread points on a sphere, keeping the ones on land. */
function dots(total: number) {
  const out: number[] = [];
  for (let i = 0; i < total; i++) {
    const y = 1 - (2 * (i + 0.5)) / total, lat = Math.asin(y) / RAD;
    const lon = ((i * 137.50776) % 360) - 180;
    if (isLand(lon, lat)) out.push(...at(lon, lat));
  }
  return new Float32Array(out);
}

/** The path from Tema to a place, lifted off the ground in the middle. */
function arc(to: Vec, steps = 44) {
  const angle = Math.acos(TEMA[0] * to[0] + TEMA[1] * to[1] + TEMA[2] * to[2]);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps, a = Math.sin((1 - t) * angle) / Math.sin(angle), b = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(t * Math.PI) * Math.min(0.42, angle * 0.24);
    return TEMA.map((v, k) => (v * a + to[k] * b) * lift) as Vec;
  });
}

/** A globe to spin by hand, with paths running out from Tema. */
export default function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext("2d")!;
    const points = dots(9000), arcs = reach.map((r) => arc(r));
    let side = 0, turn = 0.15, tilt = 0.28, speed = 0.12, held = false, px = 0, py = 0;

    const project = ([x, y, z]: Vec) => {
      const c = Math.cos(turn), s = Math.sin(turn), X = x * c + z * s, Z = z * c - x * s;
      const ct = Math.cos(tilt), st = Math.sin(tilt), R = side * 0.34;
      return [side / 2 + X * R, side / 2 - (y * ct - Z * st) * R, y * st + Z * ct] as const;
    };

    const draw = (now: number) => {
      const R = side * 0.34;
      ctx.clearRect(0, 0, side, side);
      ctx.fillStyle = "#0b1b2b";
      ctx.beginPath();
      ctx.arc(side / 2, side / 2, R, 0, Math.PI * 2);
      ctx.fill();

      const c = Math.cos(turn), s = Math.sin(turn), ct = Math.cos(tilt), st = Math.sin(tilt);
      const size = Math.max(1.5, side / 250);
      for (const front of [false, true]) {
        ctx.fillStyle = front ? "#c3d9e4" : "#5d7f99";
        for (let i = 0; i < points.length; i += 3) {
          const X = points[i] * c + points[i + 2] * s, Z = points[i + 2] * c - points[i] * s;
          const z = points[i + 1] * st + Z * ct;
          if (front ? z < 0.35 : z < 0.02 || z >= 0.35) continue;
          ctx.fillRect(side / 2 + X * R - size / 2, side / 2 - (points[i + 1] * ct - Z * st) * R - size / 2, size, size);
        }
      }

      ctx.lineCap = "round";
      arcs.forEach((path, n) => {
        const flat = path.map(project);
        const shown = (p: readonly [number, number, number]) => p[2] > 0 || Math.hypot(p[0] - side / 2, p[1] - side / 2) > R;
        ctx.strokeStyle = "#ffd21f";
        ctx.lineWidth = Math.max(1.5, side / 330);
        ctx.beginPath();
        flat.forEach((p, i) => (i && shown(p) && shown(flat[i - 1]) ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.stroke();
        const head = flat[Math.floor(((now / 2600 + n * 0.37) % 1) * (flat.length - 1))];
        const end = flat[flat.length - 1];
        ctx.fillStyle = "#ffffff";
        for (const [p, r] of [[head, side / 120], [end, side / 170]] as const) {
          if (!shown(p)) continue;
          ctx.beginPath();
          ctx.arc(p[0], p[1], r, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      const home = project(TEMA);
      if (home[2] > 0) {
        const pulse = (now / 1800) % 1;
        ctx.strokeStyle = `rgba(255,210,31,${1 - pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(home[0], home[1], side * (0.012 + pulse * 0.035), 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#ffd21f";
        ctx.beginPath();
        ctx.arc(home[0], home[1], side * 0.011, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `700 ${Math.max(14, side * 0.03)}px ${getComputedStyle(el).fontFamily}`;
        ctx.textAlign = "right";
        ctx.fillText("Tema", home[0] - side * 0.024, home[1] + side * 0.034);
      }
    };

    const fit = () => {
      side = el.clientWidth;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      el.width = el.height = Math.round(side * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      draw(0);
    };
    const resized = new ResizeObserver(fit);
    resized.observe(el);

    const still = wantsStill();
    const down = (e: PointerEvent) => { held = true; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!held) return;
      const dx = (e.clientX - px) / (side * 0.34);
      turn += dx;
      tilt = Math.min(1.1, Math.max(-1.1, tilt + (e.clientY - py) / (side * 0.34)));
      speed = dx * 40;
      px = e.clientX;
      py = e.clientY;
      if (still) draw(0);
    };
    const up = () => { held = false; };
    const keys = (e: KeyboardEvent) => {
      const by = { ArrowLeft: -0.2, ArrowRight: 0.2 }[e.key];
      if (!by) return;
      e.preventDefault();
      turn += by;
      if (still) draw(0);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("keydown", keys);

    const stop = still ? undefined : loopWhileVisible(el, (dt, now) => {
      if (!held) {
        // A flick carries on, then settles back to a slow turn.
        speed += (0.12 - speed) * Math.min(1, dt * 1.6);
        turn += speed * dt;
      }
      draw(now);
    });
    return () => {
      stop?.();
      resized.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("keydown", keys);
    };
  }, []);

  return <canvas ref={canvas} tabIndex={0} role="img" aria-label="Globe with paths running out from Tema, Ghana. Drag it, or use the left and right arrow keys, to turn it." className="block aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing" />;
}
