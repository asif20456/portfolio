# Asif Web Developer — Portfolio

Personal portfolio for **Muhammad Asif** (brand: **Asif Web Developer**).

This repository is **Phase 1** of a two-phase project: a production-quality
frontend with a clean architecture that Phase 2 extends into a full-stack
application. No Phase 2 features are implemented yet.

---

## Stack

| Concern        | Choice                                |
| -------------- | ------------------------------------- |
| Framework      | Next.js 16 (App Router, Turbopack)    |
| UI             | React 19                              |
| Language       | TypeScript (strict)                   |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`)  |
| Animation      | Framer Motion                         |
| Fonts          | `next/font` — Inter + Sora            |

No CSS framework, no component library, no state manager, no utility belt.
Dependencies are limited to the five above plus the Next.js defaults.

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | Purpose                       |
| ------------------- | ----------------------------- |
| `npm run dev`       | Development server            |
| `npm run build`     | Production build              |
| `npm run start`     | Serve the production build    |
| `npm run lint`      | ESLint                        |
| `npm run typecheck` | `tsc --noEmit`                |

---

## Routes

```
/                        Home
/about                   About
/projects                Project showcase (four scroll scenes)
/projects/drive-hub      \  Project detail — one reusable layout,
/projects/formulaforge    |  four data records
/projects/time-twist      |
/projects/knowledge-quiz / 
/experience              Development journey
/skills                  Interactive skill breakdown
/contact                 Contact form + direct contact
```

Also generated: `/robots.txt`, `/sitemap.xml`, `/icon.svg`, `/opengraph-image`.

---

## Project structure

```
src/
  app/                   Routes, layout, metadata, sitemap, robots
    globals.css          Design tokens + base/component layers
  components/
    layout/              Navbar, MobileMenu, Footer, ScrollProgress, CustomCursor
    sections/            Hero, About, Projects, Skills, Journey, Contact, CTA
    projects/            Showcase, scene, ledger, detail layout, generated visuals
    skills/              Interactive skill explorer
    contact/             Contact form
    ui/                  Button, Section, Container, Reveal, TextReveal, Tag, icons
  data/                  Static content — the single source of truth
  lib/                   Types, motion variants, route helpers, utils
public/                  Static assets
```

---

## Data architecture

All content lives in `src/data` and nowhere else. Components never hard-code
copy, technology lists or URLs.

```
src/data/site.ts       Brand, SEO, navigation, contact, social links
src/data/projects.ts   The four case studies
src/data/skills.ts     Skill categories and depth tiers
src/data/journey.ts    Development journey stages
src/data/about.ts      About narrative, focus areas, process
```

`src/lib/types.ts` defines the domain shapes (`Project`, `SkillCategory`,
`JourneyStage`, …). `projects.ts` already exposes async accessors
(`getProjects`, `getProjectBySlug`) that mirror a future data-layer call.

**Phase 2** can replace the static files with a server layer —
`PostgreSQL → Prisma → server/API → components` — without any component
changing, because components only ever import from `src/data`.

---

## Before launch: replace the placeholders

The brief required a direct contact option, a Live/GitHub button on each project
page and social links, but no real URLs existed yet. Everything fake-able was
centralised so it can be corrected in one pass:

| Placeholder                | Where                        |
| -------------------------- | ---------------------------- |
| Contact email              | `src/data/site.ts` → `contact.email` |
| Production domain          | `src/data/site.ts` → `url`   |
| Project live links         | `src/data/site.ts` → `placeholderLinks.live` |
| Project GitHub links       | `src/data/site.ts` → `placeholderGithub` |
| Social links               | `src/data/site.ts` → `socialLinks` (empty by default — add real profiles and the footer/contact page pick them up) |
| Project screenshots        | `src/data/projects.ts` → `coverImage` (currently `null`; a generated abstract visual is used instead) |

Every item is marked with a `TODO` comment at its definition.

Nothing was invented: there are no fake reviews, no fake employers, no fake
credentials and no dead social links. The `/experience` route documents
progression rather than employment for exactly this reason.

---

## Contact form

`contactFormMode` in `src/data/site.ts` is set to `"demo"`.

In demo mode the form fully validates and simulates a send, and the success
state honestly points visitors at the direct email address. `ContactForm.tsx`
contains the exact `fetch("/api/contact", …)` call to drop in; flip the mode to
`"live"` once that route exists.

---

## Accessibility, performance and motion

- Semantic landmarks, one `<h1>` per page, no skipped heading levels.
- Skip-to-content link, visible focus rings, keyboard-navigable tablist and
  mobile menu (arrow keys, Home/End, Escape, focus restoration).
- Accessible forms: real `<label>`s, `aria-invalid`, `aria-describedby`,
  `aria-live` status regions, `role="alert"` for failures.
- `prefers-reduced-motion` is honoured globally in CSS, and Framer Motion
  animations are skipped at the component level.
- A `<noscript>` rule neutralises reveal animations, so no content is ever
  invisible without JavaScript.
- The custom cursor only mounts on fine-pointer, hover-capable devices and never
  hides the native cursor.
- No continuous heavy animation; the only looping motion is a slow ambient
  drift on decorative SVG.

---

## Phase 2 (not started)

Planned, but deliberately unimplemented: authentication, admin dashboard,
PostgreSQL + Prisma, dynamic projects/skills/experience, contact message
storage, and analytics.

There is no fake admin dashboard and no fake database code in this repository.
