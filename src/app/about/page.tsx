import type { Metadata } from "next";
import { AboutNarrative } from "@/components/sections/AboutPreview";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutIntro, focusAreas, processSteps } from "@/data/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "More than just code: how Muhammad Asif — Asif Web Developer — approaches web development, interface work and problem solving.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={aboutIntro.heading}
        description={aboutIntro.lead}
        meta={
          <dl className="grid gap-x-10 gap-y-4 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Brand
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                Asif Web Developer
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Focus
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                Modern web experiences
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Based on
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                Next.js · React · TypeScript
              </dd>
            </div>
          </dl>
        }
      />

      <Section tone="paper" size="lg">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="The approach"
              title="Design and engineering decided together."
            />
          </div>
          <AboutNarrative />
        </div>
      </Section>

      <Section size="lg">
        <SectionHeading
          eyebrow="What I do"
          title="Six things worth getting right."
          description="Each of these shows up on every project, whether it is a single page or a full application."
        />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, index) => (
            <li key={area.title} className="bg-paper">
              <Reveal delay={index * 0.04} y={18} className="h-full">
                <div className="flex h-full flex-col gap-3 p-6 sm:p-7">
                  <span className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                    {area.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper" size="lg">
        <SectionHeading
          eyebrow="How I work"
          title="A process that stays out of the way."
          description="Four steps, in order. The point is not ceremony — it is making sure the right questions get asked before code is written."
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.06} y={18} className="h-full">
                <div className="flex h-full flex-col rounded-[1.25rem] border border-line bg-canvas p-6">
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl font-bold text-line-strong"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBanner
        eyebrow="Work with me"
        heading="If your project needs this level of care, let's talk."
      />
    </>
  );
}
