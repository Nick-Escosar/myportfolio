import { GitBranch, ExternalLink as ExtIcon } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { Eyebrow, ExternalLink, PlaceholderTag } from "./ui";

function LinkButton({ href, label, icon }: { href: string; label: string; icon: "repo" | "live" }) {
  const Icon = icon === "repo" ? GitBranch : ExtIcon;
  const inner = (
    <>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </>
  );
  const base = "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition";
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link not added yet"
        className={cn(base, "cursor-not-allowed border-white/[0.06] text-neutral-600")}
      >
        {inner}
      </span>
    );
  }
  return (
    <ExternalLink href={href} className={cn(base, "border-white/15 text-neutral-200 hover:border-white/50 hover:text-white")}>
      {inner}
    </ExternalLink>
  );
}

export function ProjectsTab({ mobile }: { mobile: boolean }) {
  return (
    <section aria-labelledby="projects-title" className={cn("space-y-5", mobile ? "px-5 py-6" : "px-12 py-8")}>
      <header className="border-b border-white/[0.08] pb-3">
        <Eyebrow>01 — Selected Work</Eyebrow>
        <h2 id="projects-title" className="mt-1 text-2xl font-bold tracking-tight text-white">
          Projects
        </h2>
      </header>

      <ul className={cn("grid gap-3.5", mobile ? "grid-cols-1" : "grid-cols-3")}>
        {site.projects.map((p, i) => (
          <li
            key={i}
            className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#13151a] transition hover:border-white/25"
          >
            {/* Preview image slot */}
            <div className="relative h-24 border-b border-white/[0.06] bg-gradient-to-br from-[#20242c] to-[#0d0e12]" >
            {p.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image} alt={`${p.title} preview`} className="absolute inset-0 h-full w-full object-cover" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, transparent 49%, rgba(255,255,255,.12) 50%, transparent 51%)",
                  backgroundSize: "18px 18px",
                }}
              />
              <span className="absolute bottom-2 left-3 font-mono text-[9px] uppercase tracking-wider text-neutral-500">
                Preview image
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-2 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-neutral-500">0{i + 1}</span>
                {p.placeholder && <PlaceholderTag />}
              </div>
              <h3 className="text-[15px] font-semibold text-white">{p.title}</h3>
              <p className="text-xs leading-relaxed text-neutral-400">{p.summary}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {p.tech.map((t) => (
                  <span key={t} className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-neutral-300">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-2 border-t border-white/[0.06] pt-3">
                <LinkButton href={p.repoUrl} label="Repository" icon="repo" />
                <LinkButton href={p.liveUrl} label="Live demo" icon="live" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
