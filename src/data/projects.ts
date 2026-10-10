import type { Project } from "@/lib/types";
import { placeholderGithub, placeholderLinks } from "./site";

/**
 * ---------------------------------------------------------------------------
 * PROJECTS
 * ---------------------------------------------------------------------------
 * Single source of truth for the four Phase 1 case studies.
 *
 * Phase 2 note: the `Project` shape in `src/lib/types.ts` is intentionally
 * storage-agnostic. Replacing this file with a Prisma query
 * (`prisma.project.findMany()`) requires no component changes.
 *
 * Review note: goals/features/highlights are written from the supplied project
 * descriptions. Refine the wording here — nowhere else.
 */
export const projects: Project[] = [
  {
    slug: "drive-hub",
    index: "01",
    title: "Drive Hub",
    category: "Automotive platform",
    tagline:
      "A modern automotive platform for vehicle discovery, management and booking.",
    summary:
      "Drive Hub brings vehicle discovery, management and booking into one platform, pairing a fast public catalogue with an authenticated dashboard.",
    overview:
      "Drive Hub is an automotive platform built to make the path from browsing to booking feel short. A fast, filterable catalogue handles discovery, while a protected dashboard gives signed-in users a single place to manage vehicles, bookings and account state. Next.js handles routing and rendering, and Firebase backs authentication and the live data layer so the interface updates as data changes.",
    technologies: [
      "Next.js",
      "Firebase",
      "JavaScript",
      "Authentication",
      "Dashboard",
    ],
    goals: [
      "Make vehicle discovery quick by keeping search and filtering in one responsive catalogue instead of spreading vehicles across pages.",
      "Give every signed-in user a dashboard where vehicles, bookings and account state are managed in a single place.",
      "Keep account and vehicle data consistent in real time rather than requiring manual refreshes.",
      "Treat mobile as the primary browsing surface, since most people research vehicles on a phone.",
      "Keep the public catalogue and the authenticated dashboard cleanly separated so each can evolve independently.",
    ],
    features: [
      "Sign-up, sign-in and password flows with protected routes",
      "Vehicle catalogue with search and filtering",
      "Guided booking flow from selection through to confirmation",
      "Personal dashboard for managing saved vehicles and bookings",
      "Real-time data synchronisation backed by Firebase",
      "Fully responsive layouts from small phones up to desktop",
    ],
    highlights: [
      "Separated public and authenticated areas with route groups so protected screens never leak into the public bundle.",
      "Centralised all Firebase access behind a small data module, keeping queries out of presentation components.",
      "Built reusable form, field and button primitives so auth and booking screens stayed visually consistent.",
      "Handled loading, empty and error states explicitly instead of assuming the happy path.",
    ],
    visual: "dashboard",
    accent: "#2563EB",
    liveUrl: placeholderLinks.live,
    githubUrl: placeholderGithub,
    coverImage: null,
  },
  {
    slug: "formulaforge",
    index: "02",
    title: "FormulaForge",
    category: "Educational tool",
    tagline:
      "An educational scientific calculator that unifies maths, physics and chemistry tools.",
    summary:
      "FormulaForge combines mathematics, physics and chemistry tools into a single responsive web app that works offline and installs like a native application.",
    overview:
      "FormulaForge is a modern educational scientific calculator that gathers maths, physics and chemistry tooling into one focused web experience. Rather than splitting each subject into its own product, it presents a unified workspace with a scientific input surface and a formula library that spans all three disciplines. It is built as a Progressive Web App, so it installs to a home screen and keeps working without a connection — a real advantage for students working through problem sets anywhere.",
    technologies: ["HTML", "CSS", "JavaScript", "PWA"],
    goals: [
      "Bring mathematics, physics and chemistry tools together so students stop switching between separate apps.",
      "Keep the interface responsive and readable on a phone, where most study sessions actually happen.",
      "Work reliably offline, because study does not always happen on a good connection.",
      "Be installable so it behaves like a native application rather than another browser tab.",
    ],
    features: [
      "Scientific calculator with expression input and evaluation",
      "Formula library grouped across maths, physics and chemistry",
      "Unit-aware results with readable, formatted output",
      "Offline support through a service worker cache",
      "Installable to home screen as a Progressive Web App",
      "Adaptive keypad and layout for touch and desktop input",
    ],
    highlights: [
      "Built as a Progressive Web App end to end, including a manifest and an offline caching strategy, with no framework overhead.",
      "Kept the calculation core separate from the rendering layer so expression logic stays testable on its own.",
      "Handled both keyboard and touch input as first-class paths instead of bolting mobile support on afterwards.",
      "Used plain HTML, CSS and JavaScript deliberately, which keeps the load tiny and the app fast on low-end devices.",
    ],
    visual: "calculator",
    accent: "#F5B942",
    liveUrl: placeholderLinks.live,
    githubUrl: placeholderGithub,
    coverImage: null,
  },
  {
    slug: "time-twist",
    index: "03",
    title: "Time Twist",
    category: "Utility application",
    tagline:
      "A fullscreen, offline-friendly time and clock experience for desktop and mobile.",
    summary:
      "Time Twist is a time and clock experience built around a clean fullscreen display, with offline-friendly behaviour and layouts designed for both desktop and mobile.",
    overview:
      "Time Twist explores what a clock can be when it is treated as a product rather than a utility. The core experience is a fullscreen display that reads clearly from across a room on a desktop, and stays legible one-handed on a phone. It is built with Next.js and shipped as a Progressive Web App so it can be installed and used offline, making it practical as a always-on display.",
    technologies: ["Next.js", "JavaScript", "PWA"],
    goals: [
      "Make time readable at a glance, including from a distance on a fullscreen display.",
      "Feel equally considered on desktop and mobile rather than being a scaled-down version of one layout.",
      "Stay usable without a network connection by shipping as an installable Progressive Web App.",
      "Keep the interface quiet — the time is the content, so nothing should compete with it.",
    ],
    features: [
      "Fullscreen clock display with a distraction-free layout",
      "Format and layout modes that adapt across desktop and mobile",
      "Offline-friendly behaviour backed by service worker caching",
      "Installable as a Progressive Web App",
      "Responsive typography that scales cleanly from phone to large display",
    ],
    highlights: [
      "Designed the fullscreen experience first, then derived the smaller layouts from it so the hierarchy survived the shrink.",
      "Shipped PWA plumbing — manifest and service worker — so the app installs and runs offline.",
      "Used fluid type and viewport-relative sizing to keep the display balanced across screen sizes without breakpoint overload.",
      "Kept the JavaScript surface small: the display updates are cheap and never run expensive continuous work.",
    ],
    visual: "time",
    accent: "#1E293B",
    liveUrl: placeholderLinks.live,
    githubUrl: placeholderGithub,
    coverImage: null,
  },
  {
    slug: "knowledge-quiz",
    index: "04",
    title: "Knowledge Quiz",
    category: "Interactive learning",
    tagline:
      "An interactive knowledge-testing platform with levels, scoring, timers and statistics.",
    summary:
      "Knowledge Quiz is an interactive knowledge-testing platform built on a custom quiz engine, with difficulty levels, scoring, timers and per-session statistics.",
    overview:
      "Knowledge Quiz is built around its own quiz engine rather than a third-party widget. The engine handles question flow, difficulty levels, timing and scoring, while the interface turns those mechanics into something people actually want to play through. Sessions end with statistics that show how the run went, so the result is more than a single number.",
    technologies: ["HTML", "CSS", "JavaScript", "Quiz Engine"],
    goals: [
      "Own the quiz logic outright so question flow, timing and scoring behave exactly as intended.",
      "Give people a reason to replay by adding difficulty levels rather than a single fixed run.",
      "Turn each attempt into readable feedback through scoring and session statistics.",
      "Keep the interface fast and fully responsive so the quiz never feels like it is loading.",
    ],
    features: [
      "Custom quiz engine driving question flow and progression",
      "Multiple difficulty levels that change the challenge",
      "Timed questions and a live countdown",
      "Scoring with immediate answer feedback",
      "End-of-session statistics summarising the attempt",
      "Responsive layout tuned for both phone and desktop play",
    ],
    highlights: [
      "Separated engine state from UI state, so quiz rules stay in one place and the view simply renders them.",
      "Wrote the whole experience in vanilla JavaScript, which keeps the initial load minimal and the interaction instant.",
      "Designed the timer and scoring as engine concerns rather than view concerns, avoiding drift between what is shown and what is scored.",
      "Made the results screen genuinely useful by surfacing statistics instead of only a final score.",
    ],
    visual: "quiz",
    accent: "#64748B",
    liveUrl: placeholderLinks.live,
    githubUrl: placeholderGithub,
    coverImage: null,
  },
];

/** Navigation-ordered list — used by sitemap, footer and prev/next links. */
export function getAllProjects(): Project[] {
  return projects;
}

/**
 * Async accessor shaped like a future data-layer call. Phase 2 can reimplement
 * this against Prisma without touching consumers.
 */
export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  return projects.find((project) => project.slug === slug);
}

export function getProjectNeighbours(slug: string): {
  previous: Project;
  next: Project;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  const length = projects.length;
  const previous = projects[(index - 1 + length) % length];
  const next = projects[(index + 1) % length];
  return { previous, next };
}
