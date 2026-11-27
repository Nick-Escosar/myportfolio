"use client";

import { useCallback, useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { TABS, type TabId } from "@/config/site";
import { SCENE } from "@/config/scene";
import { useAmbience } from "@/hooks/useAmbience";
import { Scene } from "./Scene";
import { Hud } from "./Hud";
import { Portfolio } from "./portfolio/Portfolio";

const isTab = (v: string): v is TabId => TABS.some((t) => t.id === v);

export function Experience() {
  const [tab, setTabState] = useState<TabId>("home");
  const [focused, setFocused] = useState(false);
  const ambience = useAmbience();

  // Deep-link support: /#projects
  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (isTab(h)) setTabState(h);
  }, []);

  const setTab = useCallback((t: TabId) => {
    setTabState(t);
    history.replaceState(null, "", t === "home" ? window.location.pathname + window.location.search : `#${t}`);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFocused(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main>
      {/* Desktop / landscape: the immersive café scene */}
      <div className="layout-desktop">
        <Scene tab={tab} setTab={setTab} focused={focused} />
        <Hud
          ambient={ambience.on}
          onAmbient={ambience.toggle}
          focused={focused}
          onFocus={() => setFocused((f) => !f)}
        />
      </div>

      {/* Phones / portrait tablets: an intentional full-width layout, not a shrunken photo */}
      <div className="layout-mobile">
        <div className="fixed inset-0 flex flex-col bg-obsidian">
          <div className="relative min-h-0 flex-1">
            <Portfolio
              tab={tab}
              setTab={setTab}
              mobile
              headerExtra={
                <button
                  type="button"
                  onClick={ambience.toggle}
                  aria-pressed={ambience.on}
                  aria-label={ambience.on ? "Turn café sounds off" : "Turn café sounds on"}
                  className="rounded-full border border-white/15 p-2 text-neutral-300"
                >
                  {ambience.on ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
              }
              banner={SCENE.image}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
