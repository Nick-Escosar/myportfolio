"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, Minimize2, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  ambient: boolean;
  onAmbient: () => void;
  focused: boolean;
  onFocus: () => void;
};

const pill =
  "pointer-events-auto inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export function Hud({ ambient, onAmbient, focused, onFocus }: Props) {
  // "Move your mouse to look around" hint: fades once you've looked around a bit (or after 12 s)
  const [hint, setHint] = useState(true);
  useEffect(() => {
    let travelled = 0;
    let last: { x: number; y: number } | null = null;
    const onMove = (e: PointerEvent) => {
      if (last) travelled += Math.hypot(e.clientX - last.x, e.clientY - last.y);
      last = { x: e.clientX, y: e.clientY };
      if (travelled > 700) setHint(false);
    };
    const t = window.setTimeout(() => setHint(false), 12000);
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-3 p-5">
      <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/80 px-3.5 py-2 text-xs text-neutral-800 shadow-sm backdrop-blur-md">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
        Workspace: Futuristic Café · POV
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onAmbient}
          aria-pressed={ambient}
          className={cn(pill, "border-black/10 bg-white/85 text-neutral-800 shadow-sm hover:bg-white")}
        >
          {ambient ? <Volume2 className="h-3.5 w-3.5" aria-hidden="true" /> : <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />}
          Café sounds: {ambient ? "On" : "Off"}
        </button>
        <button
          type="button"
          onClick={onFocus}
          aria-pressed={focused}
          className={cn(pill, "border-white/20 bg-neutral-900/85 text-white shadow-md hover:bg-neutral-900")}
        >
          {focused ? <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />}
          {focused ? "Exit focus" : "Focus screen"}
        </button>
      </div>
      <AnimatePresence>
        {hint && !focused && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none fixed inset-x-0 top-16 mx-auto w-fit rounded-full border border-white/20 bg-neutral-900/70 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur-md"
          >
            Move your mouse to look around · Hover the coffee or laptop
          </motion.p>
        )}
      </AnimatePresence>
    </header>
  );
}
