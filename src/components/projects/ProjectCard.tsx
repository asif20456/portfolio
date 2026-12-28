"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, ExternalLink } from "@/components/ui/icons";
import type { Project } from "@/lib/types";
import { projectHref } from "@/lib/routes";
import { cn } from "@/lib/utils";

const cardLayout: Record<string, string> = {
  "drive-hub": "lg:col-span-7",
  "sign-in-page": "lg:col-span-5",
  "weather-today": "lg:col-span-5",
  "knowledge-quiz": "lg:col-span-7",
  formulaforge: "lg:col-span-7",
  "watch-house": "lg:col-span-5",
  mobilestore: "lg:col-span-6",
};

const cardTheme: Record<string, string> = {
  "drive-hub": "bg-[#f3eee4] text-[#211b16] border-[#ded4c5]",
  "sign-in-page": "bg-[#111124] text-white border-[#39305c]",
  "weather-today": "bg-[#0b1725] text-white border-[#183b54]",
  "knowledge-quiz": "bg-[#0b3550] text-white border-[#087f9c]",
  formulaforge: "bg-[#1d3027] text-[#f6f0e7] border-[#3d5444]",
  "watch-house": "bg-[#f5eee2] text-[#241d15] border-[#dfcba9]",
  mobilestore: "bg-[#0c1019] text-white border-[#24313e]",
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduceMotion = useReducedMotion();
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 150, damping: 20 });
  const rotateY = useSpring(tiltY, { stiffness: 150, damping: 20 });

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tiltX.set(y * -2.5);
    tiltY.set(x * 2.5);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index % 2, 1) * 0.07 }}
      style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-4 shadow-soft transition-[border-color,box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-5",
        cardTheme[project.slug] ?? "border-line bg-paper text-ink",
        cardLayout[project.slug] ?? "lg:col-span-6",
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-90" style={{ backgroundColor: project.accent }} />

      <div className="flex items-start justify-between gap-3 px-1 pb-4 pt-1">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-mono text-xs tracking-[0.18em] opacity-60">{project.index}</span>
          <span className="truncate text-[0.62rem] font-semibold uppercase tracking-[0.16em] opacity-65">
            {project.category}
          </span>
        </div>
        {project.featured ? (
          <span className="shrink-0 rounded-full border border-current/20 px-3 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em]">
            Featured
          </span>
        ) : null}
      </div>

      <div className="relative">
        <ProjectVisual
          variant={project.visual}
          accent={project.accent}
          coverImage={project.coverImage}
          title={project.title}
          className="aspect-[1.58] w-full rounded-[1.2rem] border-white/10 shadow-none"
        />
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 font-mono text-[0.56rem] uppercase tracking-[0.15em] text-white backdrop-blur">
          Live site preview
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight sm:text-[1.7rem]">
            {project.title}
          </h2>
          <span className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: project.accent }} aria-hidden="true" />
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-75">
          {project.summary}
        </p>

        {project.technologies.length > 0 ? (
          <ul aria-label={`${project.title} verified technology and service details`} className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-full border border-current/15 px-3 py-1 font-mono text-[0.62rem] opacity-75">
                {technology}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {project.liveUrl ? (
            <ButtonLink
              href={project.liveUrl}
              variant={["sign-in-page", "weather-today", "knowledge-quiz", "formulaforge", "mobilestore"].includes(project.slug) ? "invert" : "primary"}
              icon={<ExternalLink />}
              aria-label={`Open ${project.title} live demo in a new tab`}
            >
              Live Demo
            </ButtonLink>
          ) : null}
          <Link
            href={projectHref(project.slug)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-current/20 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            Project Details <ArrowRight className="h-4 w-4" />
          </Link>
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-current/20 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10"
            >
              GitHub
            </a>
          ) : null}
        </div>
        {project.alternateUrls?.length ? (
          <p className="mt-3 text-[0.65rem] opacity-55">
            Also deployed at{" "}
            {project.alternateUrls.map((url, alternateIndex) => (
              <span key={url}>
                {alternateIndex > 0 ? ", " : ""}
                <a href={url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:opacity-100">
                  alternate site
                </a>
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </motion.article>
  );
}
