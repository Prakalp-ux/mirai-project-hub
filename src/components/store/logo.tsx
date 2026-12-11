import { useId } from "react";

import { cn } from "@/lib/utils";

export function Emblem({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--bronze)" />
          <stop offset="0.5" stopColor="var(--gold-bright)" />
          <stop offset="1" stopColor="var(--bronze)" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22.5" fill="none" stroke={`url(#${id})`} strokeWidth="1" />
      <path d="M24 9 36 37h-4.4L24 18.4 16.4 37H12Z" fill={`url(#${id})`} />
      <path d="m18.4 31 5.6-4.2 5.6 4.2-1.3 2.6-4.3-3.1-4.3 3.1Z" fill={`url(#${id})`} />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Emblem className={compact ? "size-7" : "size-9"} />
      <span
        className={cn(
          "font-display font-medium text-gold-gradient tracking-[0.42em] pl-[0.1em]",
          compact ? "text-xl" : "text-2xl",
        )}
      >
        ALPHA
      </span>
    </span>
  );
}
