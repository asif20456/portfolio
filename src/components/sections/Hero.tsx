"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";
import { HeroComposition } from "@/components/sections/HeroComposition";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { ArrowRight } from "@/components/ui/icons";
import { siteConfig } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (shouldReduceMotion) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  // Pointer input is normalised to -0.5 → 0.5; scale it into small, elegant
  // drifts. The blue glow opposes the gold one, which is what creates depth.
  const glowBlueX = useTransform(pointerX, (value) => value * -26);
  const glowBlueY = useTransform(pointerY, (value) => value * -18);
  const glowGoldX = useTransform(pointerX, (value) => value * 20);
  const glowGoldY = useTransform(pointerY, (value) => value * 14);

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate overflow-hidden border-b border-line bg-canvas pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid blueprint-grid-fade pointer-events-none absolute inset-0 -z-10"
      />
      {/* Primary blue radial glow, drifting subtly against the pointer. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[42rem] w-[42rem]"
        style={
          shouldReduceMotion ? undefined : { x: glowBlueX, y: glowBlueY }
        }
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(37,99,235,0.10), transparent)",
          }}
        />
      </motion.div>
      {/* Small gold counter-glow, drifting with the pointer for depth. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-[26rem] w-[26rem] opacity-70"
        style={
          shouldReduceMotion ? undefined : { x: glowGoldX, y: glowGoldY }
        }
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(245,185,66,0.08), transparent)",
          }}
        />
      </motion.div>

      <Container width="wide">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="max-w-2xl">
            <Reveal y={12} duration={0.5}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-3.5 py-1.5 text-xs font-medium text-ink-muted shadow-soft backdrop-blur">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
                {siteConfig.name} — {siteConfig.role}
              </span>
            </Reveal>

            <TextReveal
              as="h1"
              text={siteConfig.heroHeadline}
              stagger={0.09}
              delay={0.05}
              cinematic
              className="mt-6 text-[2.5rem] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4rem] xl:text-[4.5rem]"
            />

            <Reveal delay={0.32} y={16} blur>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {siteConfig.heroSupport}
              </p>
            </Reveal>

            <Reveal delay={0.42} y={16}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href="/projects"
                  size="lg"
                  icon={<ArrowRight />}
                  className="w-full sm:w-auto"
                >
                  Explore My Work
                </ButtonLink>
                <ButtonLink
                  href="/contact"
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Let&apos;s Work Together
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.52} y={12}>
              <ul className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
                {siteConfig.roles.map((role, index) => (
                  <li key={role} className="flex items-center gap-3">
                    {index > 0 ? (
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-gold"
                      />
                    ) : null}
                    <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted sm:text-[0.6875rem]">
                      {role}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <motion.div
            initial={
              shouldReduceMotion ? undefined : { opacity: 0, y: 28, scale: 0.98 }
            }
            animate={
              shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
          >
            <HeroComposition pointerX={pointerX} pointerY={pointerY} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
