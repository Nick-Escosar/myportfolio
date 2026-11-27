"use client";

import { useId, useState, type FormEvent } from "react";
import { Mail, GitBranch, Briefcase, Link2 } from "lucide-react";
import { site, isPlaceholderEmail } from "@/config/site";
import { cn } from "@/lib/cn";
import { Eyebrow, ExternalLink, PlaceholderTag } from "./ui";

const field =
  "w-full rounded-md border border-white/10 bg-[#0d0e12] px-3 py-2 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-white/40 focus:ring-1 focus:ring-white/30";

export function ContactTab({ mobile }: { mobile: boolean }) {
  const id = useId();
  const [notice, setNotice] = useState<string | null>(null);
  const emailReady = !isPlaceholderEmail(site.email);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!emailReady) {
      setNotice("The contact email hasn't been set yet. Add it to src/config/site.ts.");
      return;
    }
    const data = new FormData(e.currentTarget);
    const from = String(data.get("name") ?? "");
    const reply = String(data.get("email") ?? "");
    const subject = String(data.get("subject") || `Portfolio message from ${from}`);
    const body = `${data.get("message") ?? ""}\n\n— ${from}${reply ? ` (${reply})` : ""}`;
    setNotice("Opening your email app…");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const iconFor = (label: string) => (label === "GitHub" ? GitBranch : label === "LinkedIn" ? Briefcase : Link2);

  return (
    <section aria-labelledby="contact-title" className={cn("space-y-5", mobile ? "px-5 py-6" : "px-12 py-8")}>
      <header className="border-b border-white/[0.08] pb-3">
        <Eyebrow>03 — Contact</Eyebrow>
        <h2 id="contact-title" className="mt-1 text-2xl font-bold tracking-tight text-white">
          Let&apos;s talk
        </h2>
        <p className="mt-1 text-sm text-neutral-400">Send a message and it will open in your email app.</p>
      </header>

      <div className={cn("grid gap-5", mobile ? "grid-cols-1" : "grid-cols-[1.5fr_1fr]")}>
        <form onSubmit={onSubmit} className="space-y-3 rounded-lg border border-white/10 bg-[#13151b] p-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${id}-n`} className="mb-1 block font-mono text-[10px] uppercase text-neutral-400">
                Your name
              </label>
              <input id={`${id}-n`} name="name" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor={`${id}-e`} className="mb-1 block font-mono text-[10px] uppercase text-neutral-400">
                Your email
              </label>
              <input id={`${id}-e`} name="email" type="email" required autoComplete="email" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-s`} className="mb-1 block font-mono text-[10px] uppercase text-neutral-400">
              Subject
            </label>
            <input id={`${id}-s`} name="subject" className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-m`} className="mb-1 block font-mono text-[10px] uppercase text-neutral-400">
              Message
            </label>
            <textarea id={`${id}-m`} name="message" rows={mobile ? 5 : 4} required className={cn(field, "resize-none")} />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send email
          </button>
          {notice && (
            <p role="status" className="text-xs text-amber-300/90">
              {notice}
            </p>
          )}
        </form>

        <div className="space-y-3">
          <div className="space-y-2 rounded-lg border border-white/10 bg-[#13151b] p-4">
            <h3 className="font-mono text-[10px] uppercase tracking-wider text-neutral-300">Direct</h3>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-white/[0.03] p-2 text-sm">
              <span className="text-neutral-400">Email</span>
              {emailReady ? (
                <a className="font-mono text-white hover:underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              ) : (
                <span className="flex items-center gap-2 font-mono text-neutral-500">
                  {site.email} <PlaceholderTag />
                </span>
              )}
            </div>
            {site.socials.map((s) => {
              const Icon = iconFor(s.label);
              return (
                <div key={s.label} className="flex items-center justify-between rounded bg-white/[0.03] p-2 text-sm">
                  <span className="flex items-center gap-2 text-neutral-400">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {s.label}
                  </span>
                  {s.url ? (
                    <ExternalLink href={s.url} className="font-mono text-white hover:underline">
                      Open ↗
                    </ExternalLink>
                  ) : (
                    <PlaceholderTag />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
