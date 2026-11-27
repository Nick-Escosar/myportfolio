"use client";

import { LAPTOP_PANEL, LAPTOP_PANEL_WIDE } from "@/config/scene";
import { useViewport } from "@/hooks/useViewport";
import { site } from "@/config/site";
import { Hotspot } from "./Hotspot";

/** The laptop's spec card: name, RAM, CPU, GPU. Same look and behaviour as the coffee card. */
export function LaptopHotspot() {
  const { laptop } = site;
  const { width, height } = useViewport();
  const wide = height > 0 && width / height > 1.9;
  const cfg = wide ? LAPTOP_PANEL_WIDE : LAPTOP_PANEL;
  const rows = [
    { k: "RAM", v: laptop.ram },
    { k: "CPU", v: laptop.cpu },
    { k: "GPU", v: laptop.gpu },
  ];
  return (
    <Hotspot
      label={`Laptop specifications: ${laptop.name.text}`}
      key={wide ? "wide" : "std"}
      area={cfg.area}
      marker={cfg.marker}
      card={cfg.card}
      leaderTo={"bottom" in cfg.card ? cfg.card.bottom : cfg.card.y}
      radius={10}
    >
      <p className="text-[15px] font-semibold uppercase tracking-[0.18em]">{laptop.name.text}</p>
      <div className="my-2.5 h-px bg-white/25" />
      <dl className="space-y-2">
        {rows.map(({ k, v }) => (
          <div key={k} className={`flex items-baseline justify-between gap-3 text-[12px] uppercase ${wide ? "tracking-[0.1em]" : "tracking-[0.2em]"}`}>
            <dt className="text-white/70">{k}</dt>
            <dd className={`min-w-0 break-words text-right ${v.placeholder ? "text-amber-200/70" : "font-medium text-white"}`}>{v.text}</dd>
          </div>
        ))}
      </dl>
    </Hotspot>
  );
}
