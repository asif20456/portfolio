/**
 * Server-side Firestore reads that do NOT need the Firebase client SDK or the
 * Admin SDK: hits the Firestore REST API with the project ID only.
 *
 * Used by Server Components (project pages, sitemap) so public pages can render
 * from Firestore without exposing any credentials. Only published projects are
 * returned — combined with firestore.rules this keeps drafts private.
 */

import type { Project } from "@/lib/types";
import { projects as staticProjects } from "@/data/projects";

type RestField = {
  stringValue?: string;
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  arrayValue?: { values?: Array<{ stringValue?: string }> };
};

type RestDoc = {
  name?: string;
  fields?: Record<string, RestField>;
};

function projectId(): string | null {
  const id = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  return id && !id.startsWith("your_") ? id : null;
}

function num(field: RestField): number {
  if (field.integerValue != null) return Number(field.integerValue);
  if (field.doubleValue != null) return field.doubleValue;
  return 0;
}

function toProject(doc_: RestDoc, index: number): Project {
  const f = doc_.fields ?? {};
  const listOf = (key: string): string[] =>
    (f[key]?.arrayValue?.values ?? [])
      .map((value) => value.stringValue ?? "")
      .filter(Boolean);
  return {
    slug: f.slug?.stringValue ?? `project-${index + 1}`,
    index: String(num(f.order) || index + 1).padStart(2, "0"),
    title: f.title?.stringValue ?? "Untitled project",
    category: f.category?.stringValue ?? "Project",
    tagline: f.tagline?.stringValue || f.shortDescription?.stringValue || (f.description?.stringValue ?? "").slice(0, 120),
    summary: f.shortDescription?.stringValue || f.description?.stringValue || "",
    overview: f.overview?.stringValue || f.description?.stringValue || "",
    technologies: listOf("technologies"),
    goals: listOf("goals"),
    features: listOf("features"),
    highlights: listOf("highlights"),
    visual: (f.visual?.stringValue as Project["visual"]) ?? "dashboard",
    accent: f.accent?.stringValue ?? "#2563EB",
    liveUrl: f.liveUrl?.stringValue || null,
    alternateUrls: listOf("alternateUrls"),
    githubUrl: f.githubUrl?.stringValue || null,
    coverImage: f.imageUrl?.stringValue || null,
    featured: f.featured?.booleanValue ?? false,
  };
}

async function runQuery(structuredQuery: unknown): Promise<Project[] | null> {
  const id = projectId();
  if (!id) return null;

  const url = `https://firestore.googleapis.com/v1/projects/${id}/databases/(default)/documents:runQuery`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ structuredQuery }),
      // Revalidate at most every 60 seconds; pages stay fast and fresh.
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ document?: RestDoc }>;
    return rows
      .filter((row) => row.document && row.document.fields?.published?.booleanValue === true)
      .map((row, index) => toProject(row.document!, index));
  } catch {
    return null;
  }
}

export async function getServerProjects(): Promise<Project[]> {
  const rows = await runQuery({
    from: [{ collectionId: "projects" }],
    orderBy: [{ field: { fieldPath: "order" }, direction: "ASCENDING" }],
  });
  if (rows == null) return staticProjects;
  return rows;
}

export async function getServerProjectBySlug(slug: string): Promise<Project | null> {
  const id = projectId();
  if (!id) return staticProjects.find((p) => p.slug === slug) ?? null;
  const url = `https://firestore.googleapis.com/v1/projects/${id}/databases/(default)/documents/projects/${encodeURIComponent(slug)}`;
  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (res.status === 404) return null;
    if (!res.ok) return staticProjects.find((p) => p.slug === slug) ?? null;
    const doc_ = (await res.json()) as RestDoc;
    if (!doc_.fields || doc_.fields.published?.booleanValue !== true) {
      return null;
    }
    return toProject(doc_, 0);
  } catch {
    return staticProjects.find((p) => p.slug === slug) ?? null;
  }
}
