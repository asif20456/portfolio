import type { SkillCategory, SkillTier } from "@/lib/types";

/**
 * ---------------------------------------------------------------------------
 * SKILLS
 * ---------------------------------------------------------------------------
 * Grouped by discipline instead of rendered as percentage bars. `tier` is a
 * self-assessed depth, deliberately non-numeric:
 *   core      — used regularly and confidently
 *   working   — comfortable and productive
 *   exploring — actively learning
 *
 * Phase 2 can move this into a `skills` table with a `category` relation.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    summary:
      "Building interfaces that are fast, responsive and pleasant to actually use — from semantic markup up to full component systems.",
    skills: [
      { name: "HTML5", tier: "core" },
      { name: "CSS3", tier: "core" },
      { name: "JavaScript", tier: "core" },
      { name: "TypeScript", tier: "working" },
      { name: "React", tier: "core" },
      { name: "Next.js", tier: "core" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    summary:
      "Wiring applications to real data: APIs, authentication, hosted data stores and the database concepts behind them.",
    skills: [
      { name: "Node.js", tier: "working" },
      { name: "APIs", tier: "working" },
      { name: "Firebase", tier: "working" },
      { name: "Database concepts", tier: "exploring" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    summary:
      "The day-to-day workspace: version control, collaboration and the tooling that keeps a project maintainable.",
    skills: [
      { name: "Git", tier: "core" },
      { name: "GitHub", tier: "core" },
      { name: "VS Code", tier: "core" },
      { name: "Modern development tools", tier: "working" },
    ],
  },
];

export const tierLabels: Record<SkillTier, string> = {
  core: "Core",
  working: "Working",
  exploring: "Exploring",
};

export const tierDescriptions: Record<SkillTier, string> = {
  core: "Used regularly and confidently",
  working: "Comfortable and productive",
  exploring: "Actively learning",
};

export function getSkillCategories(): SkillCategory[] {
  return skillCategories;
}
