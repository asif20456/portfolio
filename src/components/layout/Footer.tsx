import Link from "next/link";
import { ArrowUpRight, Mail } from "@/components/ui/icons";
import { Container } from "@/components/ui/Container";
import { navLinks, siteConfig, socialLinks } from "@/data/site";
import { projectHref, route } from "@/lib/routes";
import { getServerProjects } from "@/lib/firestore-server";

const year = new Date().getFullYear();

export async function Footer() {
  const projects = await getServerProjects();

  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <Container width="wide" className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-8">
          <div>
            <Link
              href={route("/")}
              className="inline-flex items-center gap-2.5"
              aria-label={`${siteConfig.brand} — home`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-[0.625rem] bg-white font-display text-sm font-bold text-ink">
                A
              </span>
              <span className="leading-[1.15]">
                <span className="block font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                  Asif
                </span>
                <span className="block font-display text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                  Web Developer
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              I design and develop modern websites and web applications that
              turn ideas into digital experiences.
            </p>

            {socialLinks.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-white/70 transition-colors hover:text-gold"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav aria-labelledby="footer-navigation">
            <h2
              id="footer-navigation"
              className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-white/40"
            >
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={route(link.href)}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-projects">
            <h2
              id="footer-projects"
              className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-white/40"
            >
              Projects
            </h2>
            <ul className="mt-5 space-y-3">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={projectHref(project.slug)}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-white/40">
              Contact
            </h2>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-gold"
            >
              <Mail className="h-4 w-4" />
              {siteConfig.contact.email}
            </a>
            <p className="mt-3 text-sm text-white/55">
              {siteConfig.contact.note}
            </p>
            <Link
              href={route("/contact")}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-white"
            >
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container width="wide">
          <div className="flex flex-col gap-3 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© {year} Asif Web Developer. All rights reserved.</p>
            <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
