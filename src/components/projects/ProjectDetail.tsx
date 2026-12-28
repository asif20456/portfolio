import Link from "next/link";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { TextReveal } from "@/components/ui/TextReveal";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
} from "@/components/ui/icons";
import { projectHref } from "@/lib/routes";
import type { Project } from "@/lib/types";

interface ProjectDetailProps {
  project: Project;
  previous: Project;
  next: Project;
}

/**
 * The single implementation of a project case study.
 *
 * Every `/projects/[slug]` route renders this component, so detail pages cannot
 * drift apart from one another and Phase 2 only has to keep one layout working.
 */
export function ProjectDetail({ project, previous, next }: ProjectDetailProps) {
  const hasAnyLink = Boolean(project.liveUrl || project.githubUrl);

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <header className="relative isolate overflow-hidden border-b border-line bg-canvas">
        <div
          aria-hidden="true"
          className="blueprint-grid blueprint-grid-fade pointer-events-none absolute inset-0"
        />

        <Container className="relative pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-muted">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-accent"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/projects"
                  className="transition-colors hover:text-accent"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <Reveal y={14}>
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="numeric-outline font-display text-5xl font-bold leading-none sm:text-6xl"
                  >
                    {project.index}
                  </span>
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-muted">
                    {project.category}
                  </span>
                </div>
              </Reveal>

              <TextReveal
                as="h1"
                text={project.title}
                className="mt-5 text-[2rem] font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[3.5rem]"
              />

              <Reveal delay={0.12} y={16}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  {project.summary}
                </p>
              </Reveal>

              {project.technologies.length > 0 ? (
                <Reveal delay={0.18} y={16}>
                  <ul
                    aria-label="Verified technology and service details"
                    className="mt-7 flex flex-wrap gap-2"
                  >
                    {project.technologies.map((technology, index) => (
                      <li key={technology}>
                        <Tag tone={index === 0 ? "accent" : "neutral"}>
                          {technology}
                        </Tag>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}

              <Reveal delay={0.24} y={16}>
                <div className="mt-9 flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <ButtonLink
                      href={project.liveUrl}
                      size="lg"
                      icon={<ExternalLink />}
                      aria-label={`Open the ${project.title} live project in a new tab`}
                    >
                      Live project
                    </ButtonLink>
                  ) : null}

                  {project.githubUrl ? (
                    <ButtonLink
                      href={project.githubUrl}
                      size="lg"
                      variant="secondary"
                      icon={<ArrowUpRight />}
                      aria-label={`Open the ${project.title} source code on GitHub in a new tab`}
                    >
                      GitHub
                    </ButtonLink>
                  ) : null}

                  {project.alternateUrls?.map((url, index) => (
                    <ButtonLink
                      key={url}
                      href={url}
                      size="lg"
                      variant="secondary"
                      icon={<ExternalLink />}
                      aria-label={`Open alternate ${project.title} deployment ${index + 1} in a new tab`}
                    >
                      Alternate deployment
                    </ButtonLink>
                  ))}

                  {!hasAnyLink ? (
                    <ButtonLink href="/contact" size="lg" icon={<ArrowRight />}>
                      Ask about this project
                    </ButtonLink>
                  ) : null}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15} y={24}>
              <ProjectVisual
                variant={project.visual}
                accent={project.accent}
                coverImage={project.coverImage}
                title={project.title}
                className="aspect-[400/260] w-full shadow-soft"
              />
            </Reveal>
          </div>
        </Container>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/* Overview + goals                                                 */}
      {/* ---------------------------------------------------------------- */}
      <Section tone="paper" size="lg">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Overview"
              title="What this project is."
            />
            <Reveal delay={0.1} y={16}>
              <p className="mt-6 text-base leading-relaxed text-muted">
                {project.overview}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={20}>
            <dl className="divide-y divide-line rounded-[1.25rem] border border-line">
              <FactRow label="Platform" value="Responsive web application" />
              <FactRow label="Category" value={project.category} />
              <FactRow
                label="Primary stack"
                value={project.technologies.slice(0, 3).join(" · ") || "Not specified"}
              />
              <FactRow
                label="Full stack"
                value={`${project.technologies.length} technologies`}
              />
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-20">
          <SectionHeading
            eyebrow="Project goals"
            title="What it sets out to do."
          />
          <ol className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {project.goals.map((goal, index) => (
              <li key={goal}>
                <Reveal delay={index * 0.05} y={16}>
                  <div className="flex gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 font-mono text-xs tracking-[0.18em] text-accent"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                      {goal}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Features                                                         */}
      {/* ---------------------------------------------------------------- */}
      <Section size="lg">
        <SectionHeading
          eyebrow="Key features"
          title="What it actually does."
          description="The capabilities that make up the product, grouped in the order a user meets them."
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {project.features.map((feature, index) => (
            <li key={feature} className="bg-paper">
              <Reveal delay={index * 0.04} y={18} className="h-full">
                <div className="flex h-full flex-col gap-4 p-6">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: `${project.accent}1f`,
                      color: project.accent,
                    }}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {feature}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Highlights                                                       */}
      {/* ---------------------------------------------------------------- */}
      <Section tone="paper" size="lg">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Development highlights"
              title="Decisions worth explaining."
              description="The parts of the build that shaped how the project is structured and how it behaves."
            />
          </div>

          <ul className="space-y-4">
            {project.highlights.map((highlight, index) => (
              <li key={highlight}>
                <Reveal delay={index * 0.06} y={16}>
                  <div className="flex gap-4 rounded-2xl border border-line bg-canvas p-5 transition-colors duration-300 hover:border-accent/30">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                      {highlight}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Visual showcase                                                  */}
      {/* ---------------------------------------------------------------- */}
      <Section size="lg">
        <SectionHeading
          eyebrow="Visual showcase"
          title="The interface at a glance."
          description="A generated representation of the product surface. Real captures drop straight into this slot in the next phase."
        />
        <Reveal delay={0.12} y={24}>
          <div className="mt-10">
            <ProjectVisual
              variant={project.visual}
              accent={project.accent}
              className="aspect-[400/260] w-full shadow-soft sm:aspect-[16/7]"
            />
          </div>
        </Reveal>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* Prev / next                                                      */}
      {/* ---------------------------------------------------------------- */}
      <Section tone="paper" size="sm">
        <nav aria-label="Project navigation" className="grid gap-4 sm:grid-cols-2">
          <Link
            href={projectHref(previous.slug)}
            className="group rounded-[1.25rem] border border-line bg-canvas p-5 transition-colors duration-300 hover:border-accent/40"
          >
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
              Previous project
            </span>
            <span className="mt-3 flex items-center gap-2.5 font-display text-lg font-semibold text-ink transition-colors group-hover:text-accent">
              <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5" />
              {previous.title}
            </span>
          </Link>

          <Link
            href={projectHref(next.slug)}
            className="group rounded-[1.25rem] border border-line bg-canvas p-5 transition-colors duration-300 hover:border-accent/40 sm:text-right"
          >
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
              Next project
            </span>
            <span className="mt-3 flex items-center gap-2.5 font-display text-lg font-semibold text-ink transition-colors group-hover:text-accent sm:justify-end">
              {next.title}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </nav>
      </Section>
    </>
  );
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-6 px-5 py-4">
      <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-muted">
        {label}
      </dt>
      <dd className="text-right text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}
