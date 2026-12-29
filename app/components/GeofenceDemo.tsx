"use client";
import { useRef, useState } from "react";

const W = 640;
const H = 520;
const GATE = { x: 330, y: 250 };
const ALLOWED_M = 100;
const PX_PER_M = 1.55;

const places = [
  { label: "At the gate", x: 352, y: 268 },
  { label: "Across the road", x: 505, y: 108 },
  { label: "Still in the trotro", x: 74, y: 446 },
];

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** GeoAttend's sign-in rule: measure the distance to the workplace, refuse anything outside the radius. */
export default function GeofenceDemo() {
  const svg = useRef<SVGSVGElement>(null);
  const [phone, setPhone] = useState({ x: 505, y: 108 });
  const [dragging, setDragging] = useState(false);

  const metres = Math.round(Math.hypot(phone.x - GATE.x, phone.y - GATE.y) / PX_PER_M);
  const inside = metres <= ALLOWED_M;

  const move = (x: number, y: number) => setPhone({ x: clamp(x, 28, W - 28), y: clamp(y, 28, H - 28) });

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || !svg.current) return;
    const box = svg.current.getBoundingClientRect();
    move(((e.clientX - box.left) / box.width) * W, ((e.clientY - box.top) / box.height) * H);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 40 : 14;
    const by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (!by) return;
    e.preventDefault();
    move(phone.x + by[0], phone.y + by[1]);
  };

  return (
    <div data-ui className="bg-white">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full select-none" role="group" aria-label="Map of a school and the roads around it">
        <rect width={W} height={H} fill="#dbe9f0" />
        <g stroke="#ffffff" strokeLinecap="round" fill="none">
          <path d="M-20 470 L 660 392" strokeWidth="34" />
          <path d="M545 -20 L 588 540" strokeWidth="26" />
          <path d="M-20 92 L 560 40" strokeWidth="20" />
          <path d="M96 80 L 132 460" strokeWidth="16" />
        </g>
        <g fill="#c3d9e4">
          <rect x="20" y="130" width="62" height="54" />
          <rect x="20" y="204" width="62" height="86" />
          <rect x="24" y="312" width="66" height="70" />
          <rect x="150" y="96" width="70" height="44" />
          <rect x="610" y="90" width="50" height="90" />
          <rect x="612" y="206" width="50" height="120" />
          <rect x="250" y="462" width="110" height="50" />
          <rect x="392" y="452" width="90" height="60" />
          <rect x="180" y="4" width="120" height="30" />
        </g>
        <circle
          cx={GATE.x}
          cy={GATE.y}
          r={ALLOWED_M * PX_PER_M}
          fill={inside ? "#1f8a4c" : "#0b1b2b"}
          fillOpacity={inside ? 0.2 : 0.1}
          style={{ transition: "fill 200ms ease, fill-opacity 200ms ease" }}
        />
        <g fill="#0b1b2b">
          <path d="M248 176 h120 v34 h-84 v72 h-36 z" />
          <rect x="376" y="236" width="38" height="70" />
          <rect x="270" y="318" width="96" height="28" />
        </g>
        <circle cx={GATE.x} cy={GATE.y} r="8" fill="#ffd21f" />
        <text x={GATE.x} y="394" textAnchor="middle" fontSize="19" fontWeight="700" fill="#0b1b2b">
          100 m allowed
        </text>
        <line x1={GATE.x} y1={GATE.y} x2={phone.x} y2={phone.y} stroke={inside ? "#1f8a4c" : "#b3261e"} strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
        <g
          tabIndex={0}
          role="slider"
          aria-label="Staff phone. Drag it, or use the arrow keys."
          aria-valuemin={0}
          aria-valuemax={400}
          aria-valuenow={metres}
          aria-valuetext={`${metres} metres from the gate, ${inside ? "sign-in accepted" : "sign-in refused"}`}
          transform={`translate(${phone.x} ${phone.y})`}
          className="outline-none [&:focus-visible>circle]:stroke-[#0b1b2b]"
          style={{ touchAction: "none", cursor: dragging ? "grabbing" : "grab" }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
          }}
          onPointerMove={onPointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={onKeyDown}
        >
          <circle r="40" fill={inside ? "#1f8a4c" : "#b3261e"} stroke="#ffffff" strokeWidth="6" />
          <rect x="-11" y="-20" width="22" height="40" rx="4" fill="#ffffff" />
          <rect x="-7" y="-15" width="14" height="26" fill={inside ? "#1f8a4c" : "#b3261e"} />
        </g>
      </svg>
      <div className="p-5 md:p-7">
        <p className="h-item tabular-nums" aria-live="polite">
          {inside ? `Sign-in accepted, ${metres} m from the gate` : `Sign-in refused, ${metres} m from the gate`}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {places.map((p) => (
            <button key={p.label} type="button" onClick={() => setPhone({ x: p.x, y: p.y })} className="btn-tone !min-h-[44px] !px-4 !py-2">
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
