import { useEffect, useRef } from "react";

/**
 * AMBROHUB — cinematic 3D neon glitter background.
 *
 * A single lightweight 2D canvas scene layered to feel 3D:
 *   1. deep cinematic base wash
 *   2. drifting blue smoke blobs
 *   3. distant semi-transparent metallic crowned "A"
 *   4. rotating neon energy rings with traveling light
 *   5. floating crystal diamonds (multi-axis rotation + sparkle)
 *   6. thousands of twinkling glitter particles
 *   7. sweeping light beams + diamond lens flares
 *   8. center-left darkening + vignette for headline readability
 *
 * No Three.js / WebGL / external libs. GPU-friendly, respects
 * prefers-reduced-motion, scales density on small screens, and is
 * disabled on touch devices (a static gradient remains as fallback).
 *
 * Palette: BLACK + ELECTRIC CYAN + CHROME SILVER, subtle gold crown accent.
 */

const CYAN = "#13E9FF";
const CYAN_SOFT = "rgba(19,233,255,0.85)";
const SILVER = "#cfd8e0";
const GOLD = "#e9b449";
const GOLD_SOFT = "rgba(233,180,73,0.8)";

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isTouchDevice() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches;
}

type Glitter = {
  x: number;
  y: number;
  z: number; // 0 far .. 1 near
  r: number;
  tw: number;
  tws: number;
  vx: number;
  vy: number;
  gold: boolean;
};

type Diamond = {
  x: number;
  y: number;
  z: number;
  size: number;
  rx: number; // rotation x phase
  ry: number; // rotation y phase
  vrx: number;
  vry: number;
  tw: number;
  tws: number;
  gold: boolean;
  vx: number;
  vy: number;
};

type Ring = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  tilt: number;
  vtilt: number;
  rot: number;
  vrot: number;
  gold: boolean;
};

type Smoke = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
};

type Beam = {
  x: number;
  w: number;
  phase: number;
  speed: number;
};

export function GlitterBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    const touch = isTouchDevice();

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let glitters: Glitter[] = [];
    let diamonds: Diamond[] = [];
    let rings: Ring[] = [];
    let smokes: Smoke[] = [];
    let beams: Beam[] = [];
    let raf = 0;
    let running = true;
    let t = 0;
    let mx = 0; // mouse parallax -1..1
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    let scrollP = 0; // 0..1 page scroll progress
    let scrollTarget = 0;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const small = w < 768;
      const motionFactor = reduced ? 0.35 : 1;

      // glitter density scales with area, capped for perf
      const gCount = Math.min(
        small ? 220 : 520,
        Math.max(120, Math.floor((w * h) / 3200) * motionFactor),
      );
      glitters = Array.from({ length: gCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random(),
        r: 0.4 + Math.random() * 1.4,
        tw: Math.random() * Math.PI * 2,
        tws: rand(0.01, 0.05),
        vx: rand(-0.12, 0.12),
        vy: rand(-0.18, -0.02),
        gold: Math.random() < 0.12,
      }));

      const dCount = small ? 7 : 14;
      diamonds = Array.from({ length: dCount }, () => {
        const z = rand(0.2, 0.95);
        return {
          x: rand(0, w),
          y: rand(0, h),
          z,
          size: (small ? 10 : 16) + z * (small ? 22 : 40),
          rx: Math.random() * Math.PI * 2,
          ry: Math.random() * Math.PI * 2,
          vrx: rand(-0.006, 0.006),
          vry: rand(-0.006, 0.006),
          tw: Math.random() * Math.PI * 2,
          tws: rand(0.01, 0.03),
          gold: Math.random() < 0.18,
          vx: rand(-0.15, 0.15),
          vy: rand(-0.12, -0.02),
        };
      });

      const rCount = small ? 2 : 3;
      rings = Array.from({ length: rCount }, (_, i) => {
        const base = (small ? 180 : 320) + i * (small ? 90 : 150);
        return {
          cx: w * (0.5 + rand(-0.12, 0.12)),
          cy: h * (0.5 + rand(-0.1, 0.1)),
          rx: base,
          ry: base * rand(0.28, 0.5),
          tilt: rand(-0.5, 0.5),
          vtilt: rand(-0.0008, 0.0008),
          rot: Math.random() * Math.PI * 2,
          vrot: rand(-0.0015, 0.0015),
          gold: i === rCount - 1 && Math.random() < 0.5,
        };
      });

      const sCount = small ? 3 : 5;
      smokes = Array.from({ length: sCount }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        r: rand(180, 420),
        vx: rand(-0.05, 0.05),
        vy: rand(-0.04, -0.01),
        a: rand(0.04, 0.09),
      }));

      beams = Array.from({ length: small ? 2 : 4 }, () => ({
        x: rand(0, w),
        w: rand(120, 320),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.0006, 0.0016),
      }));
    };

    // ---- drawing helpers -------------------------------------------------

    const drawCrownedA = (px: number, py: number) => {
      const cx = w * 0.5 + px * 0.15;
      const cy = h * 0.52 + py * 0.15;
      const scale = Math.min(w, h) * 0.5;
      ctx.save();
      ctx.translate(cx, cy);

      // faint metallic glow halo
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, scale * 0.9);
      halo.addColorStop(0, "rgba(19,233,255,0.10)");
      halo.addColorStop(0.5, "rgba(19,233,255,0.04)");
      halo.addColorStop(1, "transparent");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, scale * 0.9, 0, Math.PI * 2);
      ctx.fill();

      // metallic gradient for the A
      const grad = ctx.createLinearGradient(0, -scale * 0.5, 0, scale * 0.5);
      grad.addColorStop(0, "rgba(207,216,224,0.16)");
      grad.addColorStop(0.5, "rgba(19,233,255,0.12)");
      grad.addColorStop(1, "rgba(120,130,140,0.10)");

      ctx.globalAlpha = 0.5;
      ctx.fillStyle = grad;
      ctx.strokeStyle = "rgba(19,233,255,0.22)";
      ctx.lineWidth = 2;
      ctx.shadowBlur = 40;
      ctx.shadowColor = CYAN_SOFT;

      const s = scale * 0.42;
      // letter A as a triangular frame
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.7, s);
      ctx.lineTo(s * 0.42, s);
      ctx.lineTo(0, s * 0.18);
      ctx.lineTo(-s * 0.42, s);
      ctx.lineTo(-s * 0.7, s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // crossbar
      ctx.beginPath();
      ctx.moveTo(-s * 0.26, s * 0.05);
      ctx.lineTo(s * 0.26, s * 0.05);
      ctx.lineWidth = 3;
      ctx.stroke();

      // small crown above the A
      ctx.shadowBlur = 18;
      ctx.shadowColor = GOLD_SOFT;
      ctx.strokeStyle = "rgba(233,180,73,0.4)";
      ctx.fillStyle = "rgba(233,180,73,0.12)";
      ctx.lineWidth = 2;
      const cy0 = -s - s * 0.18;
      const cw = s * 0.34;
      ctx.beginPath();
      ctx.moveTo(-cw, cy0);
      ctx.lineTo(-cw * 0.55, cy0 - cw * 0.5);
      ctx.lineTo(-cw * 0.18, cy0);
      ctx.lineTo(cw * 0.18, cy0 - cw * 0.5);
      ctx.lineTo(cw * 0.55, cy0);
      ctx.lineTo(cw, cy0 - cw * 0.5);
      ctx.lineTo(cw, cy0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // crown gems
      ctx.fillStyle = "rgba(19,233,255,0.5)";
      ctx.beginPath();
      ctx.arc(-cw * 0.55, cy0 - cw * 0.42, 2.4, 0, Math.PI * 2);
      ctx.arc(cw * 0.18, cy0 - cw * 0.42, 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawRing = (ring: Ring, px: number, py: number) => {
      ctx.save();
      ctx.translate(ring.cx + px * 0.25, ring.cy + py * 0.25);
      ctx.rotate(ring.tilt);
      const col = ring.gold ? GOLD : CYAN;
      const glow = ring.gold ? GOLD_SOFT : CYAN_SOFT;

      // ring stroke
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.18;
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 18;
      ctx.shadowColor = glow;
      ctx.beginPath();
      ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      // traveling light dot along the ring
      const segs = 60;
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2 + ring.rot;
        const head = (Math.sin(a * 2 + t * 0.6) + 1) * 0.5;
        if (head > 0.92) {
          const dx = Math.cos(a) * ring.rx;
          const dy = Math.sin(a) * ring.ry;
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    };

    const drawDiamondAt = (d: Diamond, px: number, py: number) => {
      // simulate 3D by combining x/y rotation into a projected width factor
      const sx = Math.cos(d.ry); // horizontal squash from y-rotation
      const sy = Math.cos(d.rx); // vertical squash from x-rotation
      const x = d.x + px;
      const y = d.y + py;
      const size = d.size * (0.6 + d.z * 0.7);
      const sparkle = 0.6 + Math.abs(Math.sin(d.tw)) * 0.4;

      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = (0.35 + d.z * 0.5) * sparkle;
      const col = d.gold ? GOLD : CYAN;
      const glow = d.gold ? GOLD_SOFT : CYAN_SOFT;

      // crystal body — top + bottom facets
      const halfW = size * 0.62 * Math.abs(sx);
      const halfH = size * Math.abs(sy);
      ctx.shadowBlur = size * 1.2;
      ctx.shadowColor = glow;

      const g = ctx.createLinearGradient(0, -halfH, 0, halfH);
      g.addColorStop(0, d.gold ? "rgba(233,180,73,0.85)" : "rgba(19,233,255,0.85)");
      g.addColorStop(0.5, d.gold ? "rgba(255,240,210,0.55)" : "rgba(220,250,255,0.5)");
      g.addColorStop(1, d.gold ? "rgba(180,130,40,0.7)" : "rgba(10,120,160,0.7)");
      ctx.fillStyle = g;

      ctx.beginPath();
      ctx.moveTo(0, -halfH);
      ctx.lineTo(halfW, 0);
      ctx.lineTo(0, halfH);
      ctx.lineTo(-halfW, 0);
      ctx.closePath();
      ctx.fill();

      // facet highlight (chrome reflection)
      ctx.globalAlpha = 0.5 * sparkle;
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      ctx.moveTo(0, -halfH);
      ctx.lineTo(halfW * 0.5, -halfH * 0.1);
      ctx.lineTo(0, 0);
      ctx.lineTo(-halfW * 0.5, -halfH * 0.1);
      ctx.closePath();
      ctx.fill();

      // edge stroke
      ctx.globalAlpha = 0.6 * sparkle;
      ctx.strokeStyle = col;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -halfH);
      ctx.lineTo(halfW, 0);
      ctx.lineTo(0, halfH);
      ctx.lineTo(-halfW, 0);
      ctx.closePath();
      ctx.stroke();

      ctx.restore();
    };

    // ---- main loop -------------------------------------------------------

    const render = () => {
      if (!running) return;
      t += reduced ? 0.002 : 0.01;

      // ease mouse parallax + scroll progress
      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;
      scrollP += (scrollTarget - scrollP) * 0.08;
      const px = mx * 26;
      const py = my * 18;
      // scroll-driven vertical parallax shift for depth layers
      const sShift = (scrollP - 0.5) * 2; // -1..1
      const depthY = sShift * (touch ? 40 : 90);

      ctx.clearRect(0, 0, w, h);

      // 1. base wash — tint shifts subtly with scroll (cyan deepens toward CTA)
      const base = ctx.createLinearGradient(0, 0, w, h);
      const cyanT = 0.02 + scrollP * 0.05;
      base.addColorStop(0, `rgb(${2 - cyanT * 4}, ${6 + cyanT * 20}, ${10 + cyanT * 30})`);
      base.addColorStop(0.5, "#04080d");
      base.addColorStop(1, "#01040a");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // 2. smoke
      for (const s of smokes) {
        if (!reduced) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -s.r) {
            s.y = h + s.r;
            s.x = Math.random() * w;
          }
          if (s.x < -s.r) s.x = w + s.r;
          if (s.x > w + s.r) s.x = -s.r;
        }
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, `rgba(19,233,255,${s.a})`);
        g.addColorStop(0.6, `rgba(12,90,120,${s.a * 0.4})`);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. crowned A (far back, slow parallax + scroll drift)
      drawCrownedA(px * 0.4, py * 0.4 + depthY * 0.3);

      // 4. energy rings
      for (const r of rings) {
        if (!reduced) {
          r.rot += r.vrot;
          r.tilt += r.vtilt;
        }
        drawRing(r, px, py);
      }

      // 5. floating diamonds (parallax depth by z)
      for (const d of diamonds) {
        if (!reduced) {
          d.rx += d.vrx;
          d.ry += d.vry;
          d.tw += d.tws;
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -d.size) {
            d.y = h + d.size;
            d.x = Math.random() * w;
          }
          if (d.x < -d.size) d.x = w + d.size;
          if (d.x > w + d.size) d.x = -d.size;
        }
        // depth parallax: nearer diamonds drift more with scroll
        const dpx = px * (0.4 + d.z * 0.5);
        const dpy = py * (0.4 + d.z * 0.5) + depthY * (0.2 + d.z * 0.6);
        drawDiamondAt(d, dpx, dpy);
      }

      // 6. glitter particles
      for (const p of glitters) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          p.tw += p.tws;
          if (p.y < -4) {
            p.y = h + 4;
            p.x = Math.random() * w;
          }
          if (p.x < -4) p.x = w + 4;
          if (p.x > w + 4) p.x = -4;
        }
        const tw = 0.25 + Math.abs(Math.sin(p.tw)) * 0.75;
        const a = (0.15 + p.z * 0.5) * tw;
        const r = p.r * (0.6 + p.z * 0.8);
        ctx.globalAlpha = a;
        ctx.fillStyle = p.gold ? GOLD : CYAN;
        ctx.shadowBlur = r * 4;
        ctx.shadowColor = p.gold ? GOLD_SOFT : CYAN_SOFT;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      // 7. light beams sweeping
      if (!reduced) {
        for (const b of beams) {
          b.phase += b.speed;
          const cx = (Math.sin(b.phase) * 0.5 + 0.5) * w;
          const g = ctx.createLinearGradient(cx - b.w, 0, cx + b.w, 0);
          g.addColorStop(0, "transparent");
          g.addColorStop(0.5, "rgba(19,233,255,0.05)");
          g.addColorStop(1, "transparent");
          ctx.fillStyle = g;
          ctx.fillRect(cx - b.w, 0, b.w * 2, h);
        }
      }

      // 8. center-left darkening for headline readability
      const read = ctx.createRadialGradient(
        w * 0.32,
        h * 0.42,
        0,
        w * 0.32,
        h * 0.42,
        Math.max(w, h) * 0.6,
      );
      read.addColorStop(0, "rgba(2,6,10,0.78)");
      read.addColorStop(0.45, "rgba(2,6,10,0.5)");
      read.addColorStop(1, "transparent");
      ctx.fillStyle = read;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(render);
    };

    build();
    render();

    const onResize = () => build();
    const onMove = (e: MouseEvent) => {
      tmx = (e.clientX / w) * 2 - 1;
      tmy = (e.clientY / h) * 2 - 1;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        if (raf) cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        render();
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (!touch) window.addEventListener("mousemove", onMove);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-50 overflow-hidden">
      {/* static fallback wash (visible on touch / no-canvas) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 800px at 70% -10%, color-mix(in oklab, var(--color-accent) 10%, transparent), transparent), radial-gradient(900px 700px at 0% 110%, color-mix(in oklab, var(--crown) 9%, transparent), transparent), var(--background)",
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* vignette for cinematic depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(140% 100% at 50% 50%, transparent 55%, color-mix(in oklab, var(--background) 85%, black) 100%)",
        }}
      />
    </div>
  );
}
