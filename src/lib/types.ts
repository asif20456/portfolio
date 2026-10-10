/**
 * Shared domain types.
 *
 * Phase 1 reads these from static files in `src/data`. Phase 2 can hydrate the
 * exact same shapes from PostgreSQL/Prisma through a server layer without any
 * component needing to change.
 */

export type SkillTier = "core" | "working" | "exploring";

export interface Skill {
  name: string;
  /** Self-assessed depth. Deliberately non-numeric — no fake percentages. */
  tier: SkillTier;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: Skill[];
}

export type ProjectVisualVariant =
  | "dashboard"
  | "calculator"
  | "time"
  | "quiz";

export interface Project {
  slug: string;
  /** Display index, e.g. "01". */
  index: string;
  title: string;
  /** Short descriptor shown in "at a glance" blocks, e.g. "Automotive platform". */
  category: string;
  /** One-line hook used in listings. */
  tagline: string;
  /** Paragraph shown on project cards and the detail hero. */
  summary: string;
  /** Longer narrative on the detail page. */
  overview: string;
  technologies: string[];
  goals: string[];
  features: string[];
  highlights: string[];
  /** Drives the generated abstract visual. */
  visual: ProjectVisualVariant;
  /** Hex accent used for that project's scene. */
  accent: string;
  /** Phase 2 replaces these placeholders / swaps in a CDN image. */
  liveUrl: string | null;
  githubUrl: string | null;
  coverImage: string | null;
}

export interface JourneyStage {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string[];
  technologies: string[];
}

export interface NavLink {
  label: string;
  href: string;
  /** Extra path prefixes that should also mark this link as active. */
  matchPrefixes?: string[];
}

export interface SocialLink {
  label: string;
  href: string;
}

/* -------------------------------------------------------------------------
 * FIRESTORE ADMIN CMS SHAPES
 * -------------------------------------------------------------------------
 * Documents in the `projects` and `settings` collections of Firestore. These
 * mirror the public `Project` shape above; `src/lib/content.ts` hydrates the
 * two together so components keep consuming `Project` unchanged.
 */

/** Document in the top-level `projects` collection. */
export interface ProjectDoc {
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  /** Long-form narrative blocks hydrated onto the detail page. */
  overview: string;
  category: string;
  /** One-line hook used in listings and cards. */
  tagline: string;
  technologies: string[];
  goals: string[];
  features: string[];
  highlights: string[];
  /** Drives the generated abstract visual: dashboard | calculator | time | quiz. */
  visual: ProjectVisualVariant;
  /** Hex accent used for that project's scene. */
  accent: string;
  liveUrl: string;
  githubUrl: string;
  /** Cloud Storage download URL, or empty string when none. */
  imageUrl: string;
  logoUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: number;
  updatedAt: number;
}

/** Draft shape used while editing — dates handled as strings by the form. */
export type ProjectFormValues = Omit<ProjectDoc, "createdAt" | "updatedAt" | "order">
  & { order: string };

/** Document at `settings/site`. */
export interface SiteSettingsDoc {
  siteName: string;
  ownerName: string;
  role: string;
  heroTitle: string;
  heroDescription: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  updatedAt: number;
}
