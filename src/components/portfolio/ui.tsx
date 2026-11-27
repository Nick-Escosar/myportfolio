import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small amber tag that marks content you still need to supply. */
export function PlaceholderTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber-300/90",
        className,
      )}
    >
      Placeholder
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">{children}</span>
  );
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
