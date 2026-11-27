"use client";

import { COFFEE } from "@/config/scene";
import { site } from "@/config/site";
import { Hotspot } from "./Hotspot";

/** The iced Americano on the table. Hover, focus or click it to read a small info card. */
export function CoffeeHotspot() {
  const { coffee } = site;
  return (
    <Hotspot
      label={`${coffee.name}, ${coffee.note}`}
      area={COFFEE.area}
      marker={COFFEE.marker}
      card={COFFEE.card}
      leaderTo={COFFEE.card.y + 98}
    >
      <p className="text-[15px] font-semibold uppercase tracking-[0.18em]">{coffee.name}</p>
      <div className="my-2.5 h-px bg-white/25" />
      <p className="text-[12px] uppercase tracking-[0.2em] text-white/85">{coffee.note}</p>
      <div className="mt-3 flex items-baseline justify-between text-[12px] uppercase tracking-[0.2em]">
        <span className="text-white/70">Temp</span>
        <span className="text-[18px] font-medium tracking-normal">{coffee.tempC}°C</span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-white/55">
        <span>Cold</span>
        <span className="relative h-px flex-1 bg-white/30">
          <span
            className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white"
            style={{ left: `${Math.min(100, Math.max(0, coffee.tempC))}%` }}
          />
        </span>
        <span>Hot</span>
      </div>
    </Hotspot>
  );
}
