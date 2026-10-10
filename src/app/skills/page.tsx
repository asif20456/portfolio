import type { Metadata } from "next";
import { SkillExplorer } from "@/components/skills/SkillExplorer";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The technology stack behind Asif Web Developer's work: HTML5, CSS3, JavaScript, TypeScript, React and Next.js on the frontend, plus Node.js, APIs, Firebase and database concepts on the backend.",
  alternates: { canonical: "/skills" },
};

const totalSkills = skillCategories.reduce(
  (count, category) => count + category.skills.length,
  0,
);

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="A stack I can take a product through."
        description="Grouped by discipline, labelled by honest depth. Nothing here is a percentage — a number like that says nothing useful about whether a tool is the right choice for your project."
        meta={
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Categories
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                {skillCategories.length}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Technologies
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                {totalSkills}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-muted">
                Primary
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">
                Next.js · React · TypeScript
              </dd>
            </div>
          </dl>
        }
      />

      <Section tone="paper" size="lg">
        <SectionHeading
          eyebrow="Breakdown"
          title="Depth, honestly labelled."
          description="Switch between categories to see what each area actually covers. Use the arrow keys to move between tabs."
        />
        <div className="mt-10">
          <SkillExplorer />
        </div>
      </Section>

      <Section size="lg">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="In practice"
              title="Chosen for the job, not the trend."
            />
          </div>

          <div className="space-y-5">
            <Reveal y={16}>
              <p className="text-base leading-relaxed text-muted">
                Each project in this portfolio uses a different slice of the
                stack, and that is deliberate. Drive Hub needed authentication
                and real-time data on top of Next.js. FormulaForge and Time
                Twist needed to install and work offline, so they were built as
                Progressive Web Apps. Knowledge Quiz needed a custom engine, so
                the logic was written directly rather than pulled from a
                library.
              </p>
            </Reveal>
            <Reveal delay={0.08} y={16}>
              <p className="text-base leading-relaxed text-muted">
                The frontend stack is where the depth is. React and Next.js
                handle routing, rendering and component architecture; TypeScript
                keeps the data layer honest as a project grows; Tailwind CSS
                keeps styling consistent without a second design system to
                maintain.
              </p>
            </Reveal>
            <Reveal delay={0.16} y={16}>
              <p className="text-base leading-relaxed text-muted">
                On the backend side the work is centred on Node.js, APIs,
                Firebase and the database concepts underneath them — enough to
                build and connect a real application, and the direction ongoing
                learning is pointed at.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <CtaBanner
        eyebrow="Next project"
        heading="Put this stack to work on your idea."
      />
    </>
  );
}
