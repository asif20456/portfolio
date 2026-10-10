import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";

export function JourneyPreview() {
  return (
    <Section id="experience" size="lg">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Development journey"
          index="04"
          title="From first lines of HTML to shipped products."
          description="No invented job titles. This is the actual progression: learning the fundamentals, building, experimenting, shipping real projects, then raising the standard."
          className="lg:max-w-2xl"
        />
        <Reveal delay={0.15} y={14}>
          <ButtonLink href="/experience" variant="secondary" icon={<ArrowRight />}>
            See the full journey
          </ButtonLink>
        </Reveal>
      </div>

      <JourneyTimeline limit={3} />
    </Section>
  );
}
