"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SCENE } from "@/config/scene";

type Props = {
  /** Accessible name for the hit area. */
  label: string;
  /** Clickable region, in photo pixels. */
  area: { x: number; y: number; w: number; h: number };
  /** Ring marker position, in photo pixels. */
  marker: { x: number; y: number };
  /** Card placement: give `y` to anchor its top edge, or `bottom` to anchor its bottom edge. */
  card: { x: number; w: number; y?: number; bottom?: number };
  /** Photo-y where the leader line ends (the card's edge nearest the marker). */
  leaderTo: number;
  /** Corner radius of the hit area. */
  radius?: number;
  children: ReactNode;
};

/**
 * Shared "look at this object" hotspot: invisible hit area, pulsing ring marker, leader line and
 * a dark translucent HUD card with corner ticks. Each instance keeps its own hover/pinned state,
 * so several hotspots work independently. Lives in photo coordinates, so it moves with the camera.
 */
export function Hotspot({ label, area, marker, card, leaderTo, radius = 40, children }: Props) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hover || pinned;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPinned(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cardPos =
    card.bottom !== undefined
      ? { left: card.x, bottom: SCENE.height - card.bottom, width: card.w }
      : { left: card.x, top: card.y, width: card.w };
  const horizontal = card.x > marker.x + 20; // card sits beside the marker: horizontal leader
  const lineFrom = leaderTo < marker.y ? marker.y - 11 : marker.y + 11;
  const line = horizontal
    ? { x1: marker.x + 11, y1: marker.y, x2: card.x, y2: marker.y }
    : { x1: marker.x, y1: lineFrom, x2: marker.x, y2: leaderTo };

  return (
    <>
      <button
        type="button"
        aria-label={`${label}. Show details`}
        aria-expanded={open}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onClick={() => setPinned((p) => !p)}
        className="absolute cursor-pointer bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        style={{ left: area.x, top: area.y, width: area.w, height: area.h, borderRadius: radius }}
      />

      {/* ring marker: invites a click, calms down once open */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ left: marker.x - 11, top: marker.y - 11, width: 22, height: 22 }}
      >
        <span className={`absolute inset-0 rounded-full border border-white/80 ${open ? "" : "coffee-ping"}`} />
        <span className="absolute inset-[7px] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
      </span>

      <AnimatePresence>
        {open && (
          <>
            <motion.svg
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0"
              width={SCENE.width}
              height={SCENE.height}
              viewBox={`0 0 ${SCENE.width} ${SCENE.height}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.line
                {...line}
                stroke="white"
                strokeOpacity="0.85"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </motion.svg>

            <motion.div
              role="status"
              className="pointer-events-none absolute select-none font-mono text-white"
              style={cardPos}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              <div className="relative border border-white/30 bg-[#0a0c10]/80 px-4 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-md">
                <i className="absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-white" />
                <i className="absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2 border-white" />
                <i className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-white" />
                <i className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-white" />
                {children}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
