import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  meta?: ReactNode;
  className?: string;
}

/**
 * Shared hero band for every inner route. Keeping it in one place is what keeps
 * `/about`, `/projects`, `/skills`, `/experience` and `/contact` feeling like
 * one product instead of five pages.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  meta,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        "relative isolate overflow-hidden border-b border-line bg-canvas",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="blueprint-grid blueprint-grid-fade pointer-events-none absolute inset-0"
      />
      <Container className="relative pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40">
        <Reveal y={12}>
          <span className="inline-flex items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-accent">
            <span aria-hidden="true" className="h-px w-6 bg-accent/50" />
            {eyebrow}
          </span>
        </Reveal>

        <TextReveal
          as="h1"
          text={title}
          stagger={0.075}
          className="mt-5 max-w-4xl text-[2rem] font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl"
        />

        {description ? (
          <Reveal delay={0.12} y={16}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          </Reveal>
        ) : null}

        {meta ? (
          <Reveal delay={0.2} y={16}>
            <div className="mt-8">{meta}</div>
          </Reveal>
        ) : null}
      </Container>
    </header>
  );
}
