import type { Project, ProjectDoc } from "@/lib/types";
import { projects as staticProjects } from "@/data/projects";
import { getSkillCategories } from "@/data/skills";
import { getJourneyStages } from "@/data/journey";
import { getDb, isAdminEmail } from "@/lib/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  where,
  query,
  type DocumentData,
} from "firebase/firestore";

/**
 * ---------------------------------------------------------------------------
 * PUBLIC CONTENT LAYER
 * ---------------------------------------------------------------------------
 * Projects now come from Firestore (`projects` collection, published == true,
 * ordered by `order` ASC). The static files in `src/data/projects.ts` remain as
 * an automatic fallback so the public portfolio never breaks while Firebase is
 * unconfigured or unreachable — same graceful-degradation behaviour the site
 * already had with the database layer.
 *
 * Skills/journey stay on their static data sources; the CMS manages projects.
 */

function toPublicProject(data: DocumentData, fallbackIndex: number): Project {
  const doc_ = data as Partial<ProjectDoc>;
  return {
    slug: doc_.slug ?? `project-${fallbackIndex + 1}`,
    // Ledger numerals are display-only: derived from order so the CMS
    // controls them without an extra stored field.
    index: String(doc_.order ?? fallbackIndex + 1).padStart(2, "0"),
    title: doc_.title ?? "Untitled project",
    category: doc_.category ?? "Project",
    tagline: doc_.tagline || doc_.shortDescription || (doc_.description ?? "").slice(0, 120),
    summary: doc_.shortDescription || doc_.description || "",
    overview: doc_.overview || doc_.description || "",
    technologies: doc_.technologies ?? [],
    goals: doc_.goals ?? [],
    features: doc_.features ?? [],
    highlights: doc_.highlights ?? [],
    visual: (doc_.visual as Project["visual"]) ?? "dashboard",
    accent: doc_.accent ?? "#2563EB",
    liveUrl: doc_.liveUrl || null,
    githubUrl: doc_.githubUrl || null,
    coverImage: doc_.imageUrl || null,
  };
}

export async function getPublicProjects(): Promise<Project[]> {
  const db = getDb();
  if (!db) return staticProjects;

  try {
    const snap = await getDocs(
      query(
        collection(db, "projects"),
        where("published", "==", true),
        orderBy("order", "asc"),
      ),
    );
    // Empty Firestore (fresh setup) falls back to the static case studies.
    if (snap.empty) return staticProjects;
    return snap.docs.map((snapshot, index) => toPublicProject(snapshot.data(), index));
  } catch (error) {
    console.warn("[content] Falling back to static projects:", error);
    return staticProjects;
  }
}

export async function getPublicProjectBySlug(
  slug: string,
  options?: { allowDraft?: boolean },
): Promise<Project | undefined> {
  const db = getDb();
  const allowDraft = options?.allowDraft === true;

  if (!db) {
    return staticProjects.find((project) => project.slug === slug);
  }

  try {
    const snap = await getDoc(doc(db, "projects", slug));
    if (!snap.exists()) {
      return staticProjects.find((item) => item.slug === slug);
    }
    const docAsProject = toPublicProject(snap.data(), 0);
    if (!allowDraft && !snap.get("published")) {
      return staticProjects.find((item) => item.slug === slug);
    }
    return docAsProject;
  } catch (error) {
    console.warn("[content] Falling back to static project lookup:", error);
    return staticProjects.find((item) => item.slug === slug);
  }
}

/** Same as above but skips the published filter — for admin preview flows. */
export async function getAnyProjectBySlug(slug: string) {
  return getPublicProjectBySlug(slug, { allowDraft: true });
}

export async function getPublicSkills() {
  // Skills remain a static, curated data source in this phase.
  return getSkillCategories();
}

export async function getPublicJourney() {
  // Journey stages remain a static, curated data source in this phase.
  return getJourneyStages();
}

/** Kept for compatibility with the old dashboard; no longer Prisma-backed. */
export async function getAdminDashboardStats() {
  const projects = await getPublicProjects();
  return {
    projects: projects.length,
    messages: 0,
    skills: getSkillCategories().reduce((count, group) => count + group.skills.length, 0),
    experience: getJourneyStages().length,
  };
}

export { isAdminEmail };
