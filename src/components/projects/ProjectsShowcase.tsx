import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects as fallbackProjects } from "@/data/projects";

interface ProjectsShowcaseProps {
  projects?: typeof fallbackProjects;
}

export function ProjectsShowcase({
  projects = fallbackProjects,
}: ProjectsShowcaseProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
      {projects.map((project, index) => (
        <ProjectCard key={project.slug} project={project} index={index} />
      ))}
    </div>
  );
}
