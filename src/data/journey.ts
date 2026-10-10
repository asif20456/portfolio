import type { JourneyStage } from "@/lib/types";

/**
 * ---------------------------------------------------------------------------
 * DEVELOPMENT JOURNEY
 * ---------------------------------------------------------------------------
 * The brief explicitly rules out invented employers or credentials, so this
 * section documents progression instead of employment. Everything below is
 * grounded in the projects in `src/data/projects.ts`.
 *
 * Phase 2 can promote this to an `experience` table.
 */
export const journeyStages: JourneyStage[] = [
  {
    id: "learning",
    index: "01",
    title: "Learning",
    summary:
      "Started with the fundamentals — how the web is structured, styled and brought to life.",
    details: [
      "Built a working understanding of semantic HTML and modern CSS layout.",
      "Learned JavaScript as a language, not just a collection of snippets.",
      "Focused on writing markup that is accessible and CSS that is maintainable.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "building",
    index: "02",
    title: "Building",
    summary:
      "Moved from isolated exercises to complete interfaces that had to work as a whole.",
    details: [
      "Assembled full page layouts rather than disconnected components.",
      "Started treating responsive behaviour as a design decision, not a patch.",
      "Developed a habit of shipping something complete before moving on.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "experimenting",
    index: "03",
    title: "Experimenting",
    summary:
      "Tested ideas that pushed past static pages — offline support, installable apps and custom logic.",
    details: [
      "Explored Progressive Web App fundamentals: manifests, service workers and offline caching.",
      "Wrote application logic from scratch instead of reaching for a library first.",
      "Learned where a framework genuinely helps and where plain JavaScript is the better answer.",
    ],
    technologies: ["PWA", "Service Workers", "JavaScript"],
  },
  {
    id: "creating-real-projects",
    index: "04",
    title: "Creating Real Projects",
    summary:
      "Turned experimentation into four finished products, each with real constraints and real users in mind.",
    details: [
      "Shipped FormulaForge, a PWA that unifies maths, physics and chemistry tooling.",
      "Shipped Time Twist, a fullscreen time experience designed for desktop and mobile.",
      "Shipped Knowledge Quiz, built on a custom quiz engine with levels, timers and scoring.",
      "Shipped Drive Hub, an automotive platform with authentication and a live dashboard.",
    ],
    technologies: ["Next.js", "Firebase", "PWA", "JavaScript"],
  },
  {
    id: "developing-professional-experiences",
    index: "05",
    title: "Developing Professional Experiences",
    summary:
      "Now focused on building products to a professional standard — architecture, performance and long-term maintainability.",
    details: [
      "Adopted a typed, component-driven architecture with Next.js and TypeScript.",
      "Treat performance, accessibility and SEO as delivery requirements rather than later fixes.",
      "Structure projects so they can grow: clean data layers, reusable components, predictable file organisation.",
      "Keep learning deliberately — depth in the current stack before width.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js"],
  },
];

export function getJourneyStages(): JourneyStage[] {
  return journeyStages;
}
