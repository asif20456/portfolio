import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type SectionTone = "canvas" | "paper" | "ink";
type SectionSize = "sm" | "md" | "lg";

const toneClasses: Record<SectionTone, string> = {
  canvas: "bg-canvas text-ink",
  paper: "bg-paper text-ink",
  ink: "bg-ink text-white",
};

const sizeClasses: Record<SectionSize, string> = {
  sm: "py-14 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-20 sm:py-28 lg:py-32",
};

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Applied to the inner Container so backgrounds stay full-bleed. */
  containerClassName?: string;
  tone?: SectionTone;
  size?: SectionSize;
  width?: "narrow" | "default" | "wide";
  "aria-labelledby"?: string;
}

export function Section({
  children,
  id,
  className,
  containerClassName,
  tone = "canvas",
  size = "md",
  width = "default",
  "aria-labelledby": ariaLabelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "relative isolate",
        toneClasses[tone],
        sizeClasses[size],
        className,
      )}
    >
      <Container width={width} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}
