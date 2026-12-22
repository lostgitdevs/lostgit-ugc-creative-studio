import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("h-9 w-9", className)} aria-hidden="true">
      <path d="M4 13V4h9M27 4h9v9M36 27v9h-9M13 36H4v-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="M15 11.5 28.5 20 15 28.5z" className="fill-volt" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="font-heading text-[0.8rem] leading-[1.05] font-bold tracking-[0.22em]">
        LOSTGIT
        <br />
        <span className="text-volt">CREATIVE</span>
      </span>
    </span>
  );
}
