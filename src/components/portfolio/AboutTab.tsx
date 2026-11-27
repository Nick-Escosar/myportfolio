import { site, type Text } from "@/config/site";
import { cn } from "@/lib/cn";
import { Eyebrow, PlaceholderTag } from "./ui";

function Copy({ value, className }: { value: Text; className?: string }) {
  return (
    <p className={cn("leading-relaxed", value.placeholder ? "text-neutral-500" : "text-neutral-300", className)}>
      {value.text} {value.placeholder && <PlaceholderTag className="ml-1 align-middle" />}
    </p>
  );
}

export function AboutTab({ mobile }: { mobile: boolean }) {
  const { about } = site;
  return (
    <section aria-labelledby="about-title" className={cn("space-y-6", mobile ? "px-5 py-6" : "px-12 py-8")}>
      <header
        className={cn(
          "flex gap-4 border-b border-white/[0.08] pb-4",
          mobile ? "flex-col items-start" : "items-center gap-5",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={about.photo}
          alt={`Portrait of ${site.name}`}
          width={88}
          height={88}
          className="h-[88px] w-[88px] shrink-0 rounded-full border border-white/20 bg-white/[0.04] object-cover shadow-[0_4px_18px_rgba(0,0,0,0.4)]"
        />
        <div>
          <Eyebrow>02 — About</Eyebrow>
          <h2 id="about-title" className="mt-1 text-2xl font-bold tracking-tight text-white">
            About Me
          </h2>
          <p className="mt-1 text-sm text-neutral-400">{about.tagline}</p>
        </div>
      </header>

      <div className={cn("grid gap-6", mobile ? "grid-cols-1" : "grid-cols-2")}>
        <div className="space-y-2">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-neutral-300">Background</h3>
          <Copy value={about.background} className="text-sm" />
        </div>
        <div className="space-y-2">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-neutral-300">Technical interests</h3>
          <Copy value={about.interests} className="text-sm" />
        </div>
      </div>

      <div className="space-y-3 border-t border-white/[0.08] pt-5">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-neutral-300">Skills &amp; technologies</h3>
        <div className={cn("grid gap-3", mobile ? "grid-cols-2" : "grid-cols-4")}>
          {about.skills.map((s) => (
            <div key={s.group} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
              <h4 className="mb-2 text-xs font-semibold text-white">{s.group}</h4>
              <div className="flex flex-wrap gap-1">
                {s.items.map((it) => (
                  <span
                    key={it}
                    className="rounded border border-dashed border-amber-400/30 px-1.5 py-0.5 font-mono text-[10px] text-amber-300/80"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3 border-t border-white/[0.08] pt-5">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-neutral-300">Education &amp; journey</h3>
        <ol className="space-y-2.5 border-l border-white/10 pl-4">
          {about.journey.map((j, i) => (
            <li key={i} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[21px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-neutral-500"
              />
              <div className="flex items-center gap-3 text-sm">
                <span className="w-[7.5rem] shrink-0 whitespace-nowrap font-mono text-xs text-neutral-500">{j.when}</span>
                {j.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={j.logo}
                    alt=""
                    width={26}
                    height={26}
                    className="h-[26px] w-[26px] shrink-0 rounded-full border border-white/20 bg-white/[0.06] object-contain p-0.5"
                  />
                )}
                <span className="text-neutral-300">
                  {j.what} {j.placeholder && <PlaceholderTag className="ml-1 align-middle" />}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
