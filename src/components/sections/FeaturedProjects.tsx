import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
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
          description="Seven live products, each with its own interface, audience and way to explore."
          className="lg:max-w-2xl"
        />
        <Reveal delay={0.15} y={14}>
          <ButtonLink href="/projects" variant="secondary" icon={<ArrowRight />}>
            Open the full showcase
          </ButtonLink>
        </Reveal>
      </div>

      <ProjectsShowcase projects={projects} />
    </Section>
  );
}
