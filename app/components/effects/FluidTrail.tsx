"use client";
import { useEffect, useRef } from "react";
import { loopWhileVisible } from "./screen";

const VERTEX = `#version 300 es
in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
const HEAD = `#version 300 es
precision highp float; in vec2 uv; out vec4 o; uniform vec2 px;`;

const SHADERS = {
  // Carry a field along the flow, fading it a little.
  advect: `uniform sampler2D flow, field; uniform float dt, fade; void main(){ o = texture(field, uv - dt * texture(flow, uv).xy) / (1. + fade * dt); }`,
  splat: `uniform sampler2D field; uniform vec2 at; uniform vec3 add; uniform float size, aspect; void main(){ vec2 d = uv - at; d.x *= aspect; o = vec4(texture(field, uv).xyz + exp(-dot(d, d) / size) * add, 1.); }`,
  curl: `uniform sampler2D flow; void main(){ float l = texture(flow, uv - vec2(px.x, 0.)).y, r = texture(flow, uv + vec2(px.x, 0.)).y, b = texture(flow, uv - vec2(0., px.y)).x, t = texture(flow, uv + vec2(0., px.y)).x; o = vec4(.5 * (r - l - t + b)); }`,
  // Push small swirls back in, so it curls like smoke.
  swirl: `uniform sampler2D flow, spin; uniform float dt; void main(){ float l = texture(spin, uv - vec2(px.x, 0.)).x, r = texture(spin, uv + vec2(px.x, 0.)).x, b = texture(spin, uv - vec2(0., px.y)).x, t = texture(spin, uv + vec2(0., px.y)).x, c = texture(spin, uv).x; vec2 f = .5 * vec2(abs(t) - abs(b), abs(r) - abs(l)); f = f / (length(f) + 1e-4) * c * 14.; f.y *= -1.; o = vec4(texture(flow, uv).xy + f * dt * .02, 0., 1.); }`,
  diverge: `uniform sampler2D flow; void main(){ o = vec4(.5 * (texture(flow, uv + vec2(px.x, 0.)).x - texture(flow, uv - vec2(px.x, 0.)).x + texture(flow, uv + vec2(0., px.y)).y - texture(flow, uv - vec2(0., px.y)).y)); }`,
  pressure: `uniform sampler2D press, div; void main(){ o = vec4((texture(press, uv - vec2(px.x, 0.)).x + texture(press, uv + vec2(px.x, 0.)).x + texture(press, uv - vec2(0., px.y)).x + texture(press, uv + vec2(0., px.y)).x - texture(div, uv).x) * .25); }`,
  settle: `uniform sampler2D press, flow; void main(){ o = vec4(texture(flow, uv).xy - .5 * vec2(texture(press, uv + vec2(px.x, 0.)).x - texture(press, uv - vec2(px.x, 0.)).x, texture(press, uv + vec2(0., px.y)).x - texture(press, uv - vec2(0., px.y)).x), 0., 1.); }`,
  // The cap keeps white text on top readable however much colour piles up.
  show: `uniform sampler2D dye; void main(){ vec3 c = max(texture(dye, uv).rgb, 0.); float m = max(c.r, max(c.g, c.b)); c *= m > .62 ? .62 / m : 1.; float lum = dot(c, vec3(.2126, .7152, .0722)); c *= lum > .34 ? .34 / lum : 1.; float a = clamp(max(c.r, max(c.g, c.b)) * 1.7, 0., 1.); o = vec4(c, a); }`,
};

// Deep enough for white text: blue, green, amber.
const COLOURS = [[0.05, 0.32, 0.62], [0.05, 0.42, 0.3], [0.5, 0.3, 0.02]];

type Field = { texture: WebGLTexture; target: WebGLFramebuffer; w: number; h: number };

/** Coloured smoke that trails the pointer: a small fluid simulation on the graphics card. */
export default function FluidTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl || !gl.getExtension("EXT_color_buffer_float") || !gl.getExtension("OES_texture_float_linear")) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const vertex = compile(gl.VERTEX_SHADER, VERTEX);
    const programs = Object.fromEntries(Object.entries(SHADERS).map(([name, body]) => {
      const program = gl.createProgram()!;
      gl.attachShader(program, vertex);
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, HEAD + body));
      gl.bindAttribLocation(program, 0, "p");
      gl.linkProgram(program);
      const where: Record<string, WebGLUniformLocation | null> = {};
      return [name, { program, at: (u: string) => (where[u] ??= gl.getUniformLocation(program, u)) }];
    })) as Record<keyof typeof SHADERS, { program: WebGLProgram; at: (u: string) => WebGLUniformLocation | null }>;

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const field = (w: number, h: number): Field => {
      const texture = gl.createTexture()!, target = gl.createFramebuffer()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { texture, target, w, h };
    };
    const drop = (f: Field) => { gl.deleteTexture(f.texture); gl.deleteFramebuffer(f.target); };

    let aspect = 1, flow: Field[] = [], dye: Field[] = [], press: Field[] = [], div: Field, spin: Field;
    const fit = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      [...flow, ...dye, ...press, ...(div ? [div, spin] : [])].forEach(drop);
      aspect = w / h;
      canvas.width = Math.round(w / 2);
      canvas.height = Math.round(h / 2);
      const small = [Math.round(112 * Math.max(1, aspect)), Math.round(112 / Math.min(1, aspect))] as const;
      const big = [small[0] * 3, small[1] * 3] as const;
      flow = [field(...small), field(...small)];
      press = [field(...small), field(...small)];
      dye = [field(...big), field(...big)];
      div = field(...small);
      spin = field(...small);
    };

    const pass = (name: keyof typeof SHADERS, to: Field | null, textures: Record<string, Field>, numbers: Record<string, number | number[]> = {}) => {
      const { program, at } = programs[name];
      gl.useProgram(program);
      const from = Object.values(textures)[0];
      gl.uniform2f(at("px"), 1 / from.w, 1 / from.h);
      Object.entries(textures).forEach(([key, f], unit) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, f.texture);
        gl.uniform1i(at(key), unit);
      });
      for (const [key, v] of Object.entries(numbers)) {
        if (typeof v === "number") gl.uniform1f(at(key), v);
        else if (v.length === 2) gl.uniform2f(at(key), v[0], v[1]);
        else gl.uniform3f(at(key), v[0], v[1], v[2]);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, to?.target ?? null);
      gl.viewport(0, 0, to?.w ?? canvas.width, to?.h ?? canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let pointer: { x: number; y: number } | null = null, pending: { x: number; y: number; dx: number; dy: number }[] = [];
    let quiet = 99, travelled = 0;
    const area = canvas.closest("footer")!;
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width, y = 1 - (e.clientY - box.top) / box.height;
      if (pointer) pending.push({ x, y, dx: x - pointer.x, dy: y - pointer.y });
      if (pending.length > 12) pending.shift();
      pointer = { x, y };
    };
    const leave = () => { pointer = null; };
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);

    fit();
    const resized = new ResizeObserver(fit);
    resized.observe(canvas);

    const stop = loopWhileVisible(canvas, (dt) => {
      if (!flow.length) return;
      if (pending.length) quiet = 0;
      else if ((quiet += dt) > 5) return; // Everything has faded: rest until the pointer moves.
      const step = Math.min(dt, 1 / 50);

      for (const p of pending) {
        travelled += Math.hypot(p.dx, p.dy);
        const turn = travelled * 1.4, i = Math.floor(turn) % 3, mix = turn % 1;
        const colour = COLOURS[i].map((c, k) => (c + (COLOURS[(i + 1) % 3][k] - c) * mix) * 0.42);
        pass("splat", flow[1], { field: flow[0] }, { at: [p.x, p.y], add: [p.dx * 26, p.dy * 26, 0], size: 0.0011, aspect });
        flow.reverse();
        pass("splat", dye[1], { field: dye[0] }, { at: [p.x, p.y], add: colour, size: 0.0014, aspect });
        dye.reverse();
      }
      pending = [];

      pass("curl", spin, { flow: flow[0] });
      pass("swirl", flow[1], { flow: flow[0], spin }, { dt: step });
      flow.reverse();
      pass("diverge", div, { flow: flow[0] });
      for (let i = 0; i < 14; i++) {
        pass("pressure", press[1], { press: press[0], div });
        press.reverse();
      }
      pass("settle", flow[1], { press: press[0], flow: flow[0] });
      flow.reverse();
      pass("advect", flow[1], { flow: flow[0], field: flow[0] }, { dt: step, fade: 0.7 });
      flow.reverse();
      pass("advect", dye[1], { flow: flow[0], field: dye[0] }, { dt: step, fade: 1.1 });
      dye.reverse();
      pass("show", null, { dye: dye[0] });
    });

    return () => {
      stop();
      resized.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      [...flow, ...dye, ...press, ...(div ? [div, spin] : [])].forEach(drop);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="block h-full w-full" />;
}
