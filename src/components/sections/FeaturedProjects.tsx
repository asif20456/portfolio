import { ProjectLedger } from "@/components/projects/ProjectLedger";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";
import { getServerProjects } from "@/lib/firestore-server";

export async function FeaturedProjects() {
  const projects = await getServerProjects();

  return (
    <Section id="projects" size="lg">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Selected work"
          index="01"
          title="Selected projects, built end to end."
          description="Each one started as a problem worth solving rather than a technique worth demonstrating."
          className="lg:max-w-2xl"
        />
        <Reveal delay={0.15} y={14}>
          <ButtonLink href="/projects" variant="secondary" icon={<ArrowRight />}>
            Open the full showcase
          </ButtonLink>
        </Reveal>
      </div>

      <ProjectLedger projects={projects} />
    </Section>
  );
}
