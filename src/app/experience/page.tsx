import type { Metadata } from "next";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHeader } from "@/components/sections/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "The development journey behind Asif Web Developer — from learning HTML, CSS and JavaScript, through building and experimenting, to shipping four real projects and holding them to a professional standard.",
  alternates: { canonical: "/experience" },
};

const currentlyWorkingOn = [
  "Building full-stack features with Next.js App Router and typed server code.",
  "Deepening backend and database work — APIs, data modelling and PostgreSQL with Prisma.",
  "Treating performance, accessibility and SEO as delivery requirements on every build.",
  "Keeping the component and data layers reusable so features can be added without rework.",
];

const principles = [
  "Readable beats clever.",
  "Structure data before styling screens.",
  "Motion should explain something, never just decorate.",
  "Ship responsive and accessible the first time.",
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="My Development Journey"
        description="This section documents progression rather than employment. Every stage below is grounded in work that actually exists — the projects in this portfolio."
        meta={
          <p className="max-w-2xl border-l-2 border-gold pl-4 text-sm leading-relaxed text-ink-muted">
            No invented companies, roles or credentials. If you would like more
            detail on any stage, the projects themselves are the evidence.
          </p>
        }
      />

      <Section tone="paper" size="lg">
        <SectionHeading
          eyebrow="Timeline"
          title="Five stages, in order."
          description="Each stage changed how the next one was approached."
        />
        <JourneyTimeline />
      </Section>

      <Section size="lg">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Currently"
              title="What I am working on now."
            />
            <ul className="mt-8 space-y-4">
              {currentlyWorkingOn.map((item, index) => (
                <li key={item}>
                  <Reveal delay={index * 0.05} y={16}>
                    <div className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                        {item}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading
              eyebrow="Principles"
              title="Standards that do not move."
            />
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {principles.map((principle) => (
                <li key={principle}>
                  <Tag tone="accent">{principle}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBanner
        eyebrow="Work together"
        heading="Bring the next stage to your project."
      />
    </>
  );
}
