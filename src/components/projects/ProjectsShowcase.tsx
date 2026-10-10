import { ProjectScene } from "@/components/projects/ProjectScene";
import { projects as fallbackProjects } from "@/data/projects";

interface ProjectsShowcaseProps {
  projects?: typeof fallbackProjects;
}

/**
 * Renders every project as its own scroll scene with alternating composition.
 * Shared by the projects index so the experience stays identical anywhere it
 * is embedded.
 */
export function ProjectsShowcase({ projects = fallbackProjects }: ProjectsShowcaseProps) {
  return (
    <div className="space-y-24 sm:space-y-32 lg:space-y-40">
      {projects.map((project, index) => (
        <ProjectScene
          key={project.slug}
          project={project}
          reversed={index % 2 === 1}
        />
      ))}
    </div>
  );
}
