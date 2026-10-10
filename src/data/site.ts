import type { NavLink, SocialLink } from "@/lib/types";

/**
 * ---------------------------------------------------------------------------
 * SITE CONFIGURATION
 * ---------------------------------------------------------------------------
 * Every piece of brand, SEO and contact information lives here so the rest of
 * the app never hard-codes it.
 *
 * TODO(links): the values marked below are intentional placeholders. Replace
 * them with the real ones before launch — they are the only place to change.
 */
export const siteConfig = {
  /** Person behind the brand. */
  name: "Muhammad Asif",
  /** Canonical brand name. Never abbreviate or vary this. */
  brand: "Asif Web Developer",
  brandUpper: "ASIF WEB DEVELOPER",
  role: "Web Developer",

  /** Rotating identity line used under the hero heading. */
  roles: ["Web Developer", "Creative Technologist", "Problem Solver"],

  title: "Asif Web Developer | Modern Web Development",
  description:
    "Asif Web Developer (Muhammad Asif) designs and develops modern websites and web applications with Next.js, React and TypeScript — turning ideas into fast, responsive and accessible digital experiences.",

  heroHeadline: "ASIF WEB DEVELOPER",
  heroSupport:
    "I design and develop modern websites and web applications that turn ideas into digital experiences.",

  /** TODO(url): replace with the production domain once deployed. */
  url: "https://asifwebdeveloper.com",

  contact: {
    /** TODO(email): replace with the real inbox. */
    email: "hello@asifwebdeveloper.com",
    note: "Available for freelance projects and collaborations.",
    /** Typical response window, kept vague on purpose. */
    responseTime: "Replies usually within 1–2 business days.",
  },
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects", matchPrefixes: ["/projects"] },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

/**
 * Social profiles intentionally ship empty: inventing handles would put dead
 * links on the site. Uncomment and fill the template below to render them —
 * the footer and contact page pick them up automatically.
 */
export const socialLinks: SocialLink[] = [
  // { label: "GitHub", href: "https://github.com/<your-handle>" },
  // { label: "LinkedIn", href: "https://www.linkedin.com/in/<your-handle>" },
  // { label: "X", href: "https://x.com/<your-handle>" },
];

/**
 * TODO(links): central placeholders for external project links. Swap these two
 * values for the real destinations and every project updates at once.
 */
export const placeholderLinks = {
  live: "https://example.com",
} as const;

export const placeholderGithub = "https://github.com/";

/**
 * Contact form delivery mode.
 *
 * Phase 1 ships "demo": the form validates and simulates a send, and the
 * success state honestly points visitors at the direct email address because no
 * backend is wired up yet.
 *
 * TODO(Phase 2): implement `POST /api/contact` and switch this to "live".
 */
export type ContactFormMode = "demo" | "live";
export const contactFormMode: ContactFormMode = "live";
