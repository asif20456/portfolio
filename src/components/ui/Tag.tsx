import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TagTone = "neutral" | "accent" | "ink" | "gold" | "outlineInvert";

const toneClasses: Record<TagTone, string> = {
  neutral: "border-line bg-paper text-ink-muted",
  accent: "border-accent/20 bg-accent-soft text-accent-strong",
  ink: "border-white/12 bg-white/8 text-white/85",
  gold: "border-gold/40 bg-gold-soft text-ink-soft",
  outlineInvert: "border-white/20 bg-transparent text-white/75",
};

interface TagProps {
  children: ReactNode;
  tone?: TagTone;
  className?: string;
}

export function Tag({ children, tone = "neutral", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
