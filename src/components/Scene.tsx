"use client";

import { useEffect, useMemo, useState } from "react";
import { animate, motion, useAnimationFrame, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { FOCUS, LOOK, SCENE, SCREEN_BLEED, SCREEN_CORNERS, SCREEN_SIZE } from "@/config/scene";
import { rectToQuadMatrix3d } from "@/lib/homography";
import { useViewport } from "@/hooks/useViewport";
import { Portfolio } from "./portfolio/Portfolio";
import { CoffeeHotspot } from "./CoffeeHotspot";
import { LaptopHotspot } from "./LaptopHotspot";
import type { TabId } from "@/config/site";

type Props = { tab: TabId; setTab: (t: TabId) => void; focused: boolean };

const { tl, tr, br, bl } = SCREEN_CORNERS;
const SCREEN_CENTER = { x: (tl.x + tr.x + br.x + bl.x) / 4, y: (tl.y + tr.y + br.y + bl.y) / 4 };
const SCREEN_BOX = {
  w: Math.max(tl.x, tr.x, br.x, bl.x) - Math.min(tl.x, tr.x, br.x, bl.x),
  h: Math.max(tl.y, tr.y, br.y, bl.y) - Math.min(tl.y, tr.y, br.y, bl.y),
};
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Layer 1 — the environment: the original café photo, never modified.
 * Layer 2 — the laptop screen: the portfolio, projected onto the four measured corners
 *           of the photo's real display with a homography (CSS matrix3d).
 *
 * Both layers live inside ONE scaled+translated element, so camera moves (look-around,
 * focus zoom, window resize) can never shift the screen relative to the photo.
 */
export function Scene({ tab, setTab, focused }: Props) {
  const { width: vw, height: vh } = useViewport();
  const reduce = useReducedMotion();
  const [calibrate, setCalibrate] = useState(false);

  useEffect(() => {
    setCalibrate(new URLSearchParams(window.location.search).has("calibrate"));
  }, []);

  // 4-corner projective transform for the screen (computed once; coordinates are photo pixels)
  const screenTransform = useMemo(() => {
    const m = rectToQuadMatrix3d(SCREEN_SIZE.width + SCREEN_BLEED * 2, SCREEN_SIZE.height + SCREEN_BLEED * 2, [
      shift(tl, -1, -1),
      shift(tr, 1, -1),
      shift(br, 1, 1),
      shift(bl, -1, 1),
    ]);
    return m;
  }, []);

  // ---- camera ---------------------------------------------------------------
  const cover = vw && vh ? Math.max(vw / SCENE.width, vh / SCENE.height) * LOOK.overscan : 1;
  const focusScale =
    vw && vh
      ? Math.max(cover, Math.min((FOCUS.fillWidth * vw) / SCREEN_BOX.w, (FOCUS.fillHeight * vh) / SCREEN_BOX.h))
      : 1;
  const scale = focused ? focusScale : cover;

  const target = useMemo(() => {
    const s = scale;
    const cx = focused ? vw / 2 - SCREEN_CENTER.x * s : (vw - SCENE.width * s) / 2;
    const cy = focused ? vh / 2 - SCREEN_CENTER.y * s : (vh - SCENE.height * s) / 2;
    return {
      x: clamp(cx, vw - SCENE.width * s, 0),
      y: clamp(cy, vh - SCENE.height * s, 0),
      s,
    };
  }, [scale, focused, vw, vh]);

  const baseX = useMotionValue(0);
  const baseY = useMotionValue(0);
  const baseS = useMotionValue(1);
  const firstLayout = useMemo(() => ({ done: false }), []);

  useEffect(() => {
    if (!vw || !vh) return;
    if (!firstLayout.done || reduce) {
      // No animation on first paint / for reduced motion
      baseX.set(target.x);
      baseY.set(target.y);
      baseS.set(target.s);
      firstLayout.done = true;
      return;
    }
    const opts = { type: "spring", stiffness: 90, damping: 20, mass: 0.9 } as const;
    const a = [animate(baseX, target.x, opts), animate(baseY, target.y, opts), animate(baseS, target.s, opts)];
    return () => a.forEach((c) => c.stop());
  }, [target, vw, vh, reduce, baseX, baseY, baseS, firstLayout]);

  // ---- look-around camera -----------------------------------------------------
  // lx / ly are the "head direction" in [-1, 1]: (0, 0) = looking straight at the laptop,
  // ly = 1 = looking down at the keyboard, ly = -1 = looking up at the ceiling.
  const lx = useSpring(0, { stiffness: 55, damping: 20 });
  const ly = useSpring(0, { stiffness: 55, damping: 20 });
  const strength = useMotionValue(1);
  // Resting head pose: slightly tilted down so the keyboard is in view on load. Relaxes in focus mode.
  const restY = useSpring(LOOK.restDown, { stiffness: 55, damping: 20 });
  useEffect(() => {
    restY.set(focused ? 0 : LOOK.restDown);
  }, [focused, restY]);

  // Someone who turned animations off in their OS still gets the mouse-driven look (it only
  // moves when THEY move), just gentler, and without the idle sway.
  useEffect(() => {
    strength.set((focused ? LOOK.focusStrength : 1) * (reduce ? 0.5 : 1));
  }, [focused, reduce, strength]);

  // Idle "breathing": the head never sits perfectly still.
  const swayX = useMotionValue(0);
  const swayY = useMotionValue(0);
  useAnimationFrame((t) => {
    if (reduce) return;
    swayX.set(Math.sin(t / 3300) * 0.05 + Math.sin(t / 1700) * 0.012);
    swayY.set(Math.cos(t / 4200) * 0.055);
  });
  const lookX = useTransform([lx, swayX], ([a, b]: number[]) => a + b);
  const lookY = useTransform([ly, restY, swayY], ([a, r, b]: number[]) => {
    const span = a >= 0 ? 1 - r : 1 - 0.25 * r; // look down to the very bottom, up only toward the middle
    return r + a * span + b;
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      lx.set(clamp((e.clientX / window.innerWidth - 0.5) * 2, -1, 1));
      ly.set(clamp((e.clientY / window.innerHeight - 0.5) * 2, -1, 1));
    };
    const onLeave = () => {
      lx.set(0);
      ly.set(0);
    };
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [lx, ly]);

  // Pan across all the spare image around the viewport; always stay inside the photo.
  // (0.85 leaves a little margin so the slight tilt below never exposes the photo's edge)
  const x = useTransform([baseX, lookX, baseS, strength], ([bx, l, s, k]: number[]) => {
    const slack = Math.max(0, SCENE.width * s - vw);
    return clamp(bx - l * (slack / 2) * k * LOOK.panReach, vw - SCENE.width * s, 0);
  });
  const y = useTransform([baseY, lookY, baseS, strength], ([by, l, s, k]: number[]) => {
    const slack = Math.max(0, SCENE.height * s - vh);
    return clamp(by - l * (slack / 2) * k * LOOK.panReachY, vh - SCENE.height * s, 0);
  });
  // Head turn: the whole scene (photo + screen together) rotates a touch in perspective.
  const rotY = useTransform([lookX, strength], ([l, k]: number[]) => -l * LOOK.tiltDeg * k);
  const rotX = useTransform([lookY, restY, strength], ([l, r, k]: number[]) =>
    ((l - r) * LOOK.tiltDeg * 0.75 + (r / LOOK.restDown) * LOOK.restTiltDeg) * k,
  );

  return (
    <div
      className="fixed inset-0 overflow-hidden bg-[#ececec]"
      style={{ perspective: "1600px" }}
      aria-label="Portfolio laptop in a café"
    >
      {vw === 0 && (
        // First paint (before the viewport is measured): show the photo so there is no blank flash
        // eslint-disable-next-line @next/next/no-img-element
        <img src={SCENE.image} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      )}
      {vw > 0 && (
        <motion.div className="absolute inset-0" style={{ rotateX: rotX, rotateY: rotY, transformOrigin: "50% 50%" }}>
        <motion.div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: SCENE.width, height: SCENE.height, x, y, scale: baseS }}
        >
          {/* Layer 1: environment */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SCENE.image}
            alt="A futuristic white café with sculpted curved ceilings, an iced Americano and a laptop on the table"
            width={SCENE.width}
            height={SCENE.height}
            fetchPriority="high"
            draggable={false}
            className="pointer-events-none absolute inset-0 h-full w-full select-none"
          />

          {/* Layer 2: laptop screen, projected onto the display's four corners */}
          <div
            data-testid="laptop-screen"
            className="absolute left-0 top-0 overflow-hidden bg-[#111215]"
            style={{
              width: SCREEN_SIZE.width + SCREEN_BLEED * 2,
              height: SCREEN_SIZE.height + SCREEN_BLEED * 2,
              transformOrigin: "0 0",
              transform: screenTransform,
              opacity: calibrate ? 0.55 : 1,
            }}
          >
            <div
              className="absolute overflow-hidden"
              style={{ left: SCREEN_BLEED, top: SCREEN_BLEED, width: SCREEN_SIZE.width, height: SCREEN_SIZE.height }}
            >
              <Portfolio tab={tab} setTab={setTab} />
              {/* glass: soft reflection of the café's white arches + edge shading */}
              <div aria-hidden="true" className="screen-glass pointer-events-none absolute inset-0 z-30" />
            </div>
          </div>

          <CoffeeHotspot />
          <LaptopHotspot />

          {calibrate && <CalibrationOverlay />}
        </motion.div>
        </motion.div>
      )}
    </div>
  );
}

function shift(p: { x: number; y: number }, dx: number, dy: number) {
  // Bleed in photo pixels (≈ SCREEN_BLEED virtual px × ~0.8 scale)
  const k = SCREEN_BLEED * 0.8;
  return { x: p.x + dx * k, y: p.y + dy * k };
}

function CalibrationOverlay() {
  const pts = [tl, tr, br, bl];
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${SCENE.width} ${SCENE.height}`}>
      <polygon points={pts.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#ff2d95" strokeWidth="1" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="3" fill="#ff2d95" />
          <text x={p.x + 6} y={p.y - 6} fill="#ff2d95" fontSize="11" fontFamily="monospace">
            {["tl", "tr", "br", "bl"][i]} {p.x},{p.y}
          </text>
        </g>
      ))}
    </svg>
  );
}
