# Asif Web Developer — Portfolio

Personal portfolio for **Muhammad Asif** (brand: **Asif Web Developer**).

The site presents seven live projects in an editorial, responsive gallery. Each
project has a captured screenshot of its deployed website, a detail page and a
direct live link. Project content can be managed in the Firebase admin CMS.

---

## Stack

| Concern        | Choice                                |
| -------------- | ------------------------------------- |
| Framework      | Next.js 16 (App Router, Turbopack)    |
| UI             | React 19                              |
| Language       | TypeScript (strict)                   |
| Styling        | Tailwind CSS v4 (CSS-first `@theme`)  |
| Animation      | Framer Motion                         |
| Backend        | Firebase Authentication, Firestore, Storage |
| Validation     | Zod                                   |
| Fonts          | `next/font` — Inter + Sora            |

The project uses reusable local components and keeps runtime dependencies
focused on the app's UI, validation and Firebase needs.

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
/projects                Seven-project responsive showcase
/projects/[slug]         Data-driven project detail
/experience              Development journey
/skills                  Interactive skill breakdown
/contact                 Contact form + direct contact
/admin/login             Firebase admin sign-in
/admin                   Admin overview and project/content management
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
    projects/            Showcase cards, captured previews, detail layout
    skills/              Interactive skill explorer
    contact/             Contact form
    ui/                  Button, Section, Container, Reveal, TextReveal, Tag, icons
  data/                  Curated project content and static fallback
  lib/                   Types, Firebase, Firestore and route helpers
public/projects/         Captured screenshots from the seven live websites
```

---

## Data architecture

The seven curated projects and static fallback live in `src/data/projects.ts`.
When Firebase is configured, public project pages read published project
documents from Firestore; the admin dashboard manages project content,
publication status, ordering and uploaded preview images.

```
src/data/site.ts       Brand, SEO, navigation, contact, social links
src/data/projects.ts   Seven live project records and screenshot paths
src/data/skills.ts     Skill categories and depth tiers
src/data/journey.ts    Development journey stages
src/data/about.ts      About narrative, focus areas, process
```

`src/lib/types.ts` defines the domain shapes (`Project`, `SkillCategory`,
`JourneyStage`, …). `projects.ts` already exposes async accessors
(`getProjects`, `getProjectBySlug`) that mirror a future data-layer call.

Run `npm install --save-dev firebase-admin`, then
`npx tsx scripts/migrate-projects.mjs` after placing a private service account
file at `service-account.json` to seed the seven records. The migration leaves
unrelated documents alone and unpublishes the former Time Twist entry rather
than deleting it. Keep service account credentials out of source control.

---

## Before launch: replace the placeholders

The seven deployed project URLs are configured in `src/data/projects.ts`.
GitHub buttons are omitted until verified repository links are available.

| Placeholder                | Where                        |
| -------------------------- | ---------------------------- |
| Contact email              | `src/data/site.ts` → `contact.email` |
| Production domain          | `src/data/site.ts` → `url`   |
| Social links               | `src/data/site.ts` → `socialLinks` (empty by default — add real profiles and the footer/contact page pick them up) |
| Project screenshots        | `public/projects/` (captured from each live deployment); replace or upload through the admin CMS |

Drive Hub's two Vercel URLs are represented as one project, with the alternate
deployment linked from the same card and detail page. Technology tags are only
shown where the project information verified a technology or service.

---

## Contact form

The contact form submits to `/api/contact`, which validates and rate-limits
requests before attempting to store messages in Firestore. Configure Firebase
before relying on live message delivery.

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

The URL metadata importer in `/admin/projects/new` reads page titles and
descriptions from HTTPS `*.vercel.app` deployments. Imported values are
editable and remain drafts until explicitly published. Other hosting providers
can be added manually; screenshot uploads use Firebase Storage.
