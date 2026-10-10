"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ArrowRight, ExternalLink } from "@/components/ui/icons";
import type { Project } from "@/lib/types";
import { EASE_OUT } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";
import { cn } from "@/lib/utils";

interface ProjectSceneProps {
  project: Project;
  /** Flip the composition so consecutive scenes alternate. */
  reversed?: boolean;
}

/**
 * A single project presented as its own scene rather than a card in a grid.
 *
 * Entrance is choreographed like a shot list: number → title → summary →
 * stack → problem → CTAs, with the visual scaling in from 0.96 alongside a
 * gentle scroll parallax. Scroll-linked opacity/scale/blur hand the viewer
 * from one scene to the next without ever hijacking the scrollbar — normal
 * scrolling stays comfortable and nothing is position-sticky.
 */
export function ProjectScene({ project, reversed = false }: ProjectSceneProps) {
  const sceneRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const reduce = shouldReduceMotion || isMobile;

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "end start"],
  });

  // Parallax travel for the visual. Mobile gets roughly half.
  const parallaxRange = isMobile ? 18 : 36;
  const visualY = useTransform(
    scrollYProgress,
    [0, 1],
    [parallaxRange, -parallaxRange],
  );

  // Cinematic hand-off between scenes: as a scene travels through the
  // viewport it eases up from slightly small/blurred, holds fully present in
  // the middle band, then recedes as the next scene takes over. Disabled on
  // mobile and for reduced motion, where a plain fade is enough.
  const sceneOpacity = useTransform(
    scrollYProgress,
    [0, 0.14, 0.45, 0.86, 1],
    [0.35, 1, 1, 1, 0.45],
  );
  const sceneScale = useTransform(
    scrollYProgress,
    [0, 0.14, 0.86, 1],
    [0.975, 1, 1, 0.985],
  );
  const sceneBlur = useTransform(
    scrollYProgress,
    [0, 0.14, 0.86, 1],
    [3, 0, 0, 2],
  );
  const sceneBlurFilter = useTransform(sceneBlur, (value) => `blur(${value}px)`);

  // Giant numeral drifts against the scroll slightly faster than its section.
  const numeralY = useTransform(scrollYProgress, [0, 1], [44, -44]);
  const numeralOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <article
      ref={sceneRef}
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="relative scroll-mt-28"
    >
      <motion.div
        style={
          reduce
            ? undefined
            : {
                opacity: sceneOpacity,
                scale: sceneScale,
                filter: sceneBlurFilter,
              }
        }
        className="will-change-[transform,filter]"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={cn(reversed && "lg:order-2")}>
            <motion.div
              style={reduce ? undefined : { y: numeralY, opacity: numeralOpacity }}
              className="will-change-transform"
            >
              <div className="flex items-baseline gap-4">
                <span
                  aria-hidden="true"
                  className="numeric-outline font-display text-5xl font-bold leading-none sm:text-6xl"
                >
                  {project.index}
                </span>
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-muted">
                  Case study
                </span>
              </div>
            </motion.div>

            <Reveal delay={0.05} y={18}>
              <h3
                id={`${project.slug}-title`}
                className="mt-5 font-display text-[1.75rem] font-semibold leading-tight text-ink sm:text-4xl"
              >
                {project.title}
              </h3>
            </Reveal>

            <Reveal delay={0.1} y={18}>
              <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                {project.summary}
              </p>
            </Reveal>

            <motion.ul
              aria-label={`${project.title} technology stack`}
              className="mt-6 flex flex-wrap gap-2"
              initial={reduce ? undefined : "hidden"}
              whileInView={reduce ? undefined : "show"}
              viewport={{ once: true, amount: 0.4 }}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.055 } },
              }}
            >
              {project.technologies.map((technology, index) => (
                <motion.li
                  key={technology}
                  data-reveal=""
                  variants={{
                    hidden: { opacity: 0, y: 12, scale: 0.96 },
                    show: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.45, ease: EASE_OUT },
                    },
                  }}
                >
                  <Tag tone={index === 0 ? "accent" : "neutral"}>
                    {technology}
                  </Tag>
                </motion.li>
              ))}
            </motion.ul>

            <Reveal delay={0.15} y={16}>
              <div className="mt-6 max-w-xl rounded-2xl border border-line bg-paper p-5">
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                  The problem it solves
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  {project.goals[0]}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2} y={16}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink
                  href={`/projects/${project.slug}`}
                  icon={<ArrowRight />}
                >
                  Explore project
                </ButtonLink>
                {project.liveUrl ? (
                  <ButtonLink
                    href={project.liveUrl}
                    variant="secondary"
                    icon={<ExternalLink />}
                    aria-label={`${project.title} — live project (opens in a new tab)`}
                  >
                    Live project
                  </ButtonLink>
                ) : null}
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={
              reduce
                ? undefined
                : { opacity: 0, scale: 0.96, y: 24 }
            }
            whileInView={
              reduce ? undefined : { opacity: 1, scale: 1, y: 0 }
            }
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            style={reduce ? undefined : { y: visualY }}
            className={cn(
              "will-change-transform",
              reversed && "lg:order-1",
            )}
          >
            <ProjectVisual
              variant={project.visual}
              accent={project.accent}
              className="aspect-[400/260] w-full shadow-soft"
            />
          </motion.div>
        </div>
      </motion.div>
    </article>
  );
}
