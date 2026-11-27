"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site, TABS, type TabId } from "@/config/site";
import { cn } from "@/lib/cn";
import { HomeTab } from "./HomeTab";
import { ProjectsTab } from "./ProjectsTab";
import { AboutTab } from "./AboutTab";
import { ContactTab } from "./ContactTab";

type Props = {
  tab: TabId;
  setTab: (t: TabId) => void;
  mobile?: boolean;
  /** Mobile only: extra control shown in the header (e.g. the sound toggle). */
  headerExtra?: ReactNode;
  /** Mobile only: café photo shown as the Home hero banner. */
  banner?: string;
};

/**
 * One shared underline for the nav. It is positioned from each tab's offsetLeft / offsetWidth
 * (which ignore CSS transforms, so it stays exact inside the projected laptop screen) and glides
 * between tabs with a CSS transition. Re-measured on resize, font load and layout changes.
 */
function NavTabs({ tab, setTab, mobile }: { tab: TabId; setTab: (t: TabId) => void; mobile: boolean }) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const btnRefs = useRef<Partial<Record<TabId, HTMLButtonElement | null>>>({});
  const [bar, setBar] = useState<{ left: number; width: number } | null>(null);
  const [animate, setAnimate] = useState(false);

  const measure = useCallback(() => {
    const el = btnRefs.current[tab];
    if (!el || el.offsetWidth === 0) return; // hidden (the other layout) — measure again when shown
    const inset = 8; // matches the old `inset-x-2`
    setBar((prev) => {
      const next = { left: el.offsetLeft + inset, width: el.offsetWidth - inset * 2 };
      return prev && prev.left === next.left && prev.width === next.width ? prev : next;
    });
  }, [tab]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    Object.values(btnRefs.current).forEach((b) => b && ro.observe(b));
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // Only start animating after the first placement, so the bar never slides in from nowhere on load.
  useEffect(() => {
    if (!bar) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [bar]);

  return (
    <ul ref={listRef} className={cn("relative flex items-center", mobile ? "w-full justify-around" : "gap-1")}>
      {TABS.map((t) => {
        const active = t.id === tab;
        return (
          <li key={t.id}>
            <button
              ref={(el) => {
                btnRefs.current[t.id] = el;
              }}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => setTab(t.id)}
              className={cn(
                "px-3 text-[13px] font-medium transition-colors hover:text-white",
                mobile ? "py-3.5" : "py-2.5",
                active ? "text-white" : "text-neutral-400",
              )}
            >
              {t.label}
            </button>
          </li>
        );
      })}
      {bar && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[2px] rounded-full bg-white"
          style={{
            width: bar.width,
            transform: `translateX(${bar.left}px)`,
            transition:
              animate && !reduce
                ? "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
                : "none",
          }}
        />
      )}
    </ul>
  );
}

/**
 * The portfolio UI itself. It knows nothing about the café or the laptop:
 * it just fills whatever box it is placed in (the projected laptop screen on desktop,
 * the viewport on mobile).
 */
export function Portfolio({ tab, setTab, mobile = false, headerExtra, banner }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [tab]);

  const nav = (
    <nav
      aria-label="Portfolio sections"
      className={cn(
        "relative z-20 flex shrink-0 items-center bg-[#0c0d10]/95 backdrop-blur",
        mobile
          ? "order-last justify-around border-t border-white/10 px-2 pb-[max(0.25rem,env(safe-area-inset-bottom))]"
          : "h-11 justify-between border-b border-white/[0.08] px-12",
      )}
    >
      {!mobile && (
        <button
          type="button"
          onClick={() => setTab("home")}
          className="text-[13px] font-bold tracking-[0.18em] text-white transition hover:text-neutral-300"
        >
          {site.brand}
        </button>
      )}
      <NavTabs tab={tab} setTab={setTab} mobile={mobile} />
    </nav>
  );

  return (
    <div className="flex h-full w-full flex-col bg-obsidian font-sans text-neutral-200">
      {mobile && (
        <div className="relative z-20 flex shrink-0 items-center justify-between px-5 py-3">
          <span className="text-[13px] font-bold tracking-[0.18em] text-white">{site.brand}</span>
          {headerExtra}
        </div>
      )}
      {nav}
      <div ref={scroller} className="screen-scroll relative z-10 min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            className="flex min-h-full flex-col"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {tab === "home" && <HomeTab go={setTab} mobile={mobile} banner={banner} />}
            {tab === "projects" && <ProjectsTab mobile={mobile} />}
            {tab === "about" && <AboutTab mobile={mobile} />}
            {tab === "contact" && <ContactTab mobile={mobile} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
