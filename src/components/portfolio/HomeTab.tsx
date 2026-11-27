import { ArrowRight, ChevronDown } from "lucide-react";
import { site, type TabId } from "@/config/site";
import { cn } from "@/lib/cn";
import { HeroArt } from "./HeroArt";

export function HomeTab({ go, mobile, banner }: { go: (t: TabId) => void; mobile: boolean; banner?: string }) {
  return (
    <section
      aria-labelledby="home-title"
      className={cn("relative flex flex-1 flex-col overflow-hidden", mobile ? "px-5 pb-6 pt-40" : "px-12 pb-5 pt-8")}
    >
      {/* Mobile: the café's curved architecture becomes the hero banner (cropped above the laptop) */}
      {mobile && banner && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={banner}
            alt=""
            className="absolute left-1/2 top-0 h-[640px] w-auto max-w-none -translate-x-[46%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-obsidian/55 to-obsidian" />
        </div>
      )}

      {/* Architectural backdrop, fading into the dark UI */}
      {!mobile && <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0",
          mobile ? "left-0 opacity-30" : "w-[58%] opacity-90",
        )}
        style={{
          maskImage: mobile
            ? "linear-gradient(to bottom, black, transparent 85%)"
            : "linear-gradient(to right, transparent 0%, black 55%)",
          WebkitMaskImage: mobile
            ? "linear-gradient(to bottom, black, transparent 85%)"
            : "linear-gradient(to right, transparent 0%, black 55%)",
        }}
      >
        <HeroArt className="h-full w-full" />
      </div>}

      <div className="relative z-10 my-auto flex flex-col gap-3">
        <p className={cn("font-light text-neutral-300", mobile ? "text-lg" : "text-2xl")}>Hi, I&apos;m</p>
        <h1
          id="home-title"
          className={cn(
            "font-bold leading-[1.05] tracking-tight text-white",
            mobile ? "text-[2.1rem]" : "text-[2.9rem]",
          )}
        >
          {site.name}
        </h1>
        <p className={cn("text-neutral-300", mobile ? "text-sm" : "text-[15px]")}>
          {site.roles.join(" · ")}
        </p>
        <p className={cn("max-w-md text-neutral-400", mobile ? "text-[13px]" : "text-sm")}>{site.intro}</p>

        <div className="mt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => go("projects")}
            className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:border-white hover:bg-white hover:text-black"
          >
            View My Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go("about")}
            className="inline-flex items-center rounded-full border border-white/20 bg-black/40 px-5 py-2.5 text-sm font-medium text-neutral-100 backdrop-blur transition hover:border-white/60 hover:bg-white/10"
          >
            About Me
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => go("projects")}
        className="relative z-10 mt-6 inline-flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-widest text-neutral-400 transition hover:text-white"
      >
        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-neutral-500">
          <ChevronDown className="h-3 w-3" aria-hidden="true" />
        </span>
        Scroll Down
      </button>
    </section>
  );
}
