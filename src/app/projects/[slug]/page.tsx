import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getServerProjectBySlug, getServerProjects } from "@/lib/firestore-server";
import { siteConfig } from "@/data/site";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

// Dynamic rendering: projects are Firestore-backed and can change from the
// admin dashboard at any time, so slugs cannot be baked in at build time.
export const dynamicParams = true;

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getServerProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
      description: "The project you were looking for is not available.",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} | ${siteConfig.brand}`,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.brand}`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getServerProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getServerProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const previous = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <>
      <ProjectDetail project={project} previous={previous} next={next} />
      <CtaBanner
        eyebrow="Build something like this"
        heading={`Need something in the spirit of ${project.title}?`}
        description="Describe the problem and the constraints. I will tell you honestly what is worth building first."
      />
    </>
  );
}
