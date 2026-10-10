import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  /**
   * Optional ordinal shown before the eyebrow (e.g. "01"). Reinforces the
   * numbered-chapter structure of the scroll narrative.
   */
  index?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col",
        isCenter ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal y={12}>
          <span
            className={cn(
              "inline-flex items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.24em]",
              isDark ? "text-gold" : "text-accent",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-px w-6",
                isDark ? "bg-gold/60" : "bg-accent/50",
              )}
            />
            {index ? (
              <span
                aria-hidden="true"
                className={cn("tabular-nums", isDark ? "text-gold" : "text-accent")}
              >
                {index} /
              </span>
            ) : null}
            {eyebrow}
          </span>
        </Reveal>
      ) : null}

      <TextReveal
        as="h2"
        text={title}
        className={cn(
          "mt-4 text-[1.75rem] font-semibold leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
          isDark ? "text-white" : "text-ink",
          titleClassName,
        )}
      />

      {description ? (
        <Reveal delay={0.1} y={16}>
          <p
            className={cn(
              "mt-5 max-w-2xl text-[0.9375rem] leading-relaxed sm:text-base lg:text-lg",
              isDark ? "text-white/65" : "text-muted",
              isCenter && "mx-auto",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
