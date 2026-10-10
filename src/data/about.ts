export interface FocusArea {
  title: string;
  description: string;
}

/**
 * The About narrative and the six focus areas.
 *
 * Kept as data rather than inline JSX so Phase 2 can move it into the database
 * alongside projects and skills.
 */
export const aboutIntro = {
  heading: "More Than Just Code.",
  lead: "I focus on creating useful, modern and carefully designed web experiences — work where the thinking behind the interface is as considered as the code that ships it.",
  paragraphs: [
    "Every project starts with the problem: who is using it, what they actually need, and what would make the experience simpler. Design and implementation are decided together rather than one after the other.",
    "My work covers the full surface of a modern web product — structure, interface, interaction and the data behind it. That range is what makes it possible to move between a public marketing page and an authenticated dashboard without the quality dropping between them.",
    "The standard stays the same either way: fast, responsive, accessible, and straightforward for whoever maintains it next.",
  ],
} as const;

/** The working process, described in the order it happens. */
export const processSteps: FocusArea[] = [
  {
    title: "Understand",
    description:
      "Start with the problem and the people in it. What has to be true for this to be worth building?",
  },
  {
    title: "Design",
    description:
      "Shape the structure and the interface together, so the layout is answering a real question rather than filling space.",
  },
  {
    title: "Build",
    description:
      "Implement in typed, reusable components with the data layer kept separate from presentation.",
  },
  {
    title: "Refine and ship",
    description:
      "Check responsiveness, accessibility and performance on real breakpoints before it goes out, not after.",
  },
];

export const focusAreas: FocusArea[] = [
  {
    title: "Web development",
    description:
      "Building websites and web applications from the ground up, with an architecture that still holds up as the product grows.",
  },
  {
    title: "UI implementation",
    description:
      "Turning a design into precise, production-ready interfaces — spacing, states and small details included.",
  },
  {
    title: "Interactive experiences",
    description:
      "Motion, transitions and interaction patterns used deliberately, in service of clarity rather than spectacle.",
  },
  {
    title: "Responsive design",
    description:
      "Layouts composed for each breakpoint on its own terms, instead of one desktop layout squeezed to fit.",
  },
  {
    title: "Problem solving",
    description:
      "Breaking an unclear requirement down into something buildable, then choosing the simplest solution that works.",
  },
  {
    title: "Modern web technologies",
    description:
      "Next.js, React, TypeScript and the wider toolchain — chosen because they suit the job, not by default.",
  },
];
