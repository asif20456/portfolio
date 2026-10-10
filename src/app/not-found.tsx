import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { navLinks } from "@/data/site";
import { route } from "@/lib/routes";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-dvh items-center overflow-hidden bg-canvas">
      <div
        aria-hidden="true"
        className="blueprint-grid blueprint-grid-fade pointer-events-none absolute inset-0"
      />

      <Container className="relative py-32">
        <Reveal y={14}>
          <span className="font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-accent">
            404 — page not found
          </span>
        </Reveal>

        <h1 className="mt-6 max-w-3xl font-display text-[2rem] font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
          This page does not exist.
        </h1>

        <Reveal delay={0.1} y={16}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            The link may be out of date, or the address may have a typo in it.
            Everything on the site is still one click away.
          </p>
        </Reveal>

        <Reveal delay={0.18} y={16}>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/" size="lg" icon={<ArrowRight />}>
              Back to home
            </ButtonLink>
            <ButtonLink href="/projects" size="lg" variant="secondary">
              Browse projects
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.24} y={16}>
          <nav aria-label="Site" className="mt-14 border-t border-line pt-8">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={route(link.href)}
                    className="text-sm font-medium text-ink-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </Container>
    </section>
  );
}
