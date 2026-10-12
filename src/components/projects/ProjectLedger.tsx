import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import type { Project } from "@/lib/types";
import { projectHref } from "@/lib/routes";

/**
 * Compact, hover-reactive ledger of projects for the home page.
 *
 * Deliberately different from the full showcase on `/projects`: the home page
 * needs a fast overview, not four full scenes.
 */
export function ProjectLedger({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return (
      <p className="mt-12 border-t border-line py-8 text-sm text-muted">
        New projects are on the way.
      </p>
    );
  }

  return (
    <ul className="mt-12 border-t border-line">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <Reveal delay={index * 0.06} y={16}>
            <Link
              href={projectHref(project.slug)}
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-line py-6 transition-colors sm:gap-x-8 sm:py-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-[-1rem] inset-y-0 -z-10 rounded-2xl bg-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <span
                aria-hidden="true"
                className="font-mono text-xs tracking-[0.18em] text-muted transition-colors duration-300 group-hover:text-accent"
              >
                {project.index}
              </span>

              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-accent sm:text-2xl">
                    {project.title}
                  </span>
                  <span className="hidden font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-muted sm:inline">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                </span>
                <span className="mt-1.5 block max-w-2xl text-sm leading-relaxed text-muted">
                  {project.tagline}
                </span>
              </span>

              <span className="flex items-center gap-2 self-start pt-1 sm:self-center sm:pt-0">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-150"
                  style={{ backgroundColor: project.accent }}
                />
                <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
