import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";
import { getServerProjects } from "@/lib/firestore-server";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore seven live projects by Asif Web Developer through real website screenshots, project details and verified technology information.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getServerProjects();

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Seven live products. Seven distinct digital worlds."
        description="Explore real captures from each deployed website, open a project brief, or visit the live build. Technology is listed only where verified."
        meta={
          <nav aria-label="Jump to project">
            <ul className="flex flex-wrap gap-2">
              {projects.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`#${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink-muted transition-colors duration-300 hover:border-accent/40 hover:text-accent"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-[0.625rem] tracking-[0.16em] text-muted"
                    >
                      {project.index}
                    </span>
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <Section size="lg">
        {projects.length > 0 ? (
          <ProjectsShowcase projects={projects} />
        ) : (
          <p className="text-sm text-muted">There are no published projects yet.</p>
        )}
      </Section>

      <CtaBanner
        eyebrow="Your project"
        heading="The next case study could be yours."
      />
    </>
  );
}
