/**
 * =============================================================================
 * FIRESTORE MIGRATION — seeds the four existing portfolio projects
 * =============================================================================
 * Usage:
 *   1. One-time:   npm i -D firebase-admin
 *   2. Download a service account key:
 *      Firebase console → Project settings → Service accounts
 *      → "Generate new private key" → save as `service-account.json`
 *      (keep it OUT of git — it is already gitignored in .gitignore)
 *   3. Run:        node scripts/migrate-projects.mjs
 *
 * Document IDs are the project slugs, so public URLs stay
 * /projects/drive-hub, /projects/formulaforge, etc.
 *
 * Idempotent: re-running overwrites these four docs with the same data and
 * never duplicates projects.
 * =============================================================================
 */

import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";

const serviceAccount = JSON.parse(
  readFileSync(new URL("../service-account.json", import.meta.url), "utf8"),
);

initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

const now = Timestamp.now();

const projects = [
  {
    slug: "drive-hub",
    title: "Drive Hub",
    category: "Automotive platform",
    tagline: "A modern automotive platform for vehicle discovery, management and booking.",
    shortDescription:
      "Drive Hub brings vehicle discovery, management and booking into one platform, pairing a fast public catalogue with an authenticated dashboard.",
    description:
      "Drive Hub is an automotive platform built to make the path from browsing to booking feel short. A fast, filterable catalogue handles discovery, while a protected dashboard gives signed-in users a single place to manage vehicles, bookings and account state. Next.js handles routing and rendering, and Firebase backs authentication and the live data layer so the interface updates as data changes.",
    overview:
      "Drive Hub is an automotive platform built to make the path from browsing to booking feel short. A fast, filterable catalogue handles discovery, while a protected dashboard gives signed-in users a single place to manage vehicles, bookings and account state. Next.js handles routing and rendering, and Firebase backs authentication and the live data layer so the interface updates as data changes.",
    technologies: ["Next.js", "Firebase", "JavaScript", "Authentication", "Dashboard"],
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
    liveUrl: "",
    githubUrl: "",
    imageUrl: "",
    logoUrl: "",
    featured: true,
    published: true,
    order: 1,
    createdAt: now,
    updatedAt: now,
  },
  {
    slug: "formulaforge",
    title: "FormulaForge",
    category: "Educational tool",
    tagline: "An educational scientific calculator that unifies maths, physics and chemistry tools.",
    shortDescription:
      "FormulaForge combines mathematics, physics and chemistry tools into a single responsive web app that works offline and installs like a native application.",
    description:
      "FormulaForge is a modern educational scientific calculator that gathers maths, physics and chemistry tooling into one focused web experience. Rather than splitting each subject into its own product, it presents a unified workspace with a scientific input surface and a formula library that spans all three disciplines. It is built as a Progressive Web App, so it installs to a home screen and keeps working without a connection — a real advantage for students working through problem sets anywhere.",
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
    liveUrl: "",
    githubUrl: "",
    imageUrl: "",
    logoUrl: "",
    featured: true,
    published: true,
    order: 2,
    createdAt: now,
    updatedAt: now,
  },
  {
    slug: "time-twist",
    title: "Time Twist",
    category: "Utility application",
    tagline: "A fullscreen, offline-friendly time and clock experience for desktop and mobile.",
    shortDescription:
      "Time Twist is a time and clock experience built around a clean fullscreen display, with offline-friendly behaviour and layouts designed for both desktop and mobile.",
    description:
      "Time Twist explores what a clock can be when it is treated as a product rather than a utility. The core experience is a fullscreen display that reads clearly from across a room on a desktop, and stays legible one-handed on a phone. It is built with Next.js and shipped as a Progressive Web App so it can be installed and used offline, making it practical as a always-on display.",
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
    liveUrl: "",
    githubUrl: "",
    imageUrl: "",
    logoUrl: "",
    featured: false,
    published: true,
    order: 3,
    createdAt: now,
    updatedAt: now,
  },
  {
    slug: "knowledge-quiz",
    title: "Knowledge Quiz",
    category: "Interactive learning",
    tagline: "An interactive knowledge-testing platform with levels, scoring, timers and statistics.",
    shortDescription:
      "Knowledge Quiz is an interactive knowledge-testing platform built on a custom quiz engine, with difficulty levels, scoring, timers and per-session statistics.",
    description:
      "Knowledge Quiz is built around its own quiz engine rather than a third-party widget. The engine handles question flow, difficulty levels, timing and scoring, while the interface turns those mechanics into something people actually want to play through. Sessions end with statistics that show how the run went, so the result is more than a single number.",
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
    liveUrl: "",
    githubUrl: "",
    imageUrl: "",
    logoUrl: "",
    featured: false,
    published: true,
    order: 4,
    createdAt: now,
    updatedAt: now,
  },
];

// Default site settings document — update from the admin dashboard afterwards.
await db.doc("settings/site").set(
  {
    siteName: "Asif Web Developer",
    ownerName: "Muhammad Asif",
    role: "Web Developer",
    heroTitle: "ASIF WEB DEVELOPER",
    heroDescription:
      "I design and develop modern websites and web applications that turn ideas into digital experiences.",
    email: "",
    github: "",
    linkedin: "",
    location: "",
    updatedAt: now,
  },
  { merge: true },
);

for (const project of projects) {
  await db.collection("projects").doc(project.slug).set(project, { merge: true });
  console.log(`Seeded: ${project.slug} (order ${project.order})`);
}

console.log("\nMigration complete: 4 projects + settings/site written to Firestore.");
console.log("Next: create your admin user and set its UID in firestore.rules.");
