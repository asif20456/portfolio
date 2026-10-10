import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TextReveal } from "@/components/ui/TextReveal";
import { ArrowUpRight, ArrowRight, Mail } from "@/components/ui/icons";
import { navLinks, siteConfig, socialLinks } from "@/data/site";
import { route } from "@/lib/routes";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ContactSectionProps {
  /** The contact page renders its own PageHeader, so the heading can be hidden. */
  showHeading?: boolean;
}

/**
 * Closing scene of the scroll narrative.
 *
 * The form keeps its light card so it stays usable and readable; everything
 * around it shifts to the dark "finale" treatment — deep ink panel, ambient
 * aurora, numbered eyebrow, dramatic heading and a final CTA that lands last.
 */
export function ContactSection({ showHeading = true }: ContactSectionProps) {
  return (
    <Section id="contact" tone="canvas" size="lg" className="bg-transparent">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Deep ink panel behind the finale. */}
        <div className="absolute inset-x-0 top-16 bottom-0 rounded-t-[2.5rem] bg-ink" />
        {/* Ambient blue aurora, drifting very slowly. */}
        <div className="contact-aurora absolute -left-24 top-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgba(37,99,235,0.35),transparent)]" />
        <div className="contact-aurora absolute -right-20 bottom-24 h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(closest-side,rgba(245,185,66,0.18),transparent)] [animation-delay:-9s]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {showHeading ? (
        <div className="relative pb-14 sm:pb-16">
          <Reveal y={12}>
            <span className="inline-flex items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-gold">
              <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
              03 / Contact
            </span>
          </Reveal>

          <h2 className="mt-5 max-w-3xl">
            <TextReveal
              as="span"
              text="LET'S"
              cinematic
              stagger={0.09}
              className="block font-display text-[2.5rem] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.25rem]"
            />
            <TextReveal
              as="span"
              text="BUILD SOMETHING."
              cinematic
              stagger={0.06}
              delay={0.18}
              className="block font-display text-[2.5rem] font-bold uppercase leading-[1.02] tracking-[-0.02em] text-white/90 sm:text-6xl lg:text-[4.25rem]"
            />
          </h2>

          <Reveal delay={0.35} y={16} blur>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              Have an idea? Let&apos;s turn it into a digital experience.
            </p>
          </Reveal>

          <Reveal delay={0.45} y={16}>
            <div className="mt-8">
              <ButtonLink
                href={`mailto:${siteConfig.contact.email}`}
                variant="invert"
                size="lg"
                icon={<ArrowRight />}
              >
                Start the conversation
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      ) : null}

      <div
        className={cn(
          "grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12",
          showHeading && "mt-4",
        )}
      >
        <Reveal y={20}>
          <ContactForm />
        </Reveal>

        <div className="space-y-6">
          <Reveal delay={0.08} y={20}>
            <div className="rounded-[1.25rem] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
              <h3 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-white/50">
                Prefer to email directly?
              </h3>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group mt-4 inline-flex items-center gap-2.5 font-display text-base font-semibold text-white transition-colors hover:text-gold sm:text-lg"
              >
                <Mail className="h-[1.125rem] w-[1.125rem] text-gold" />
                <span className="break-all">{siteConfig.contact.email}</span>
              </a>
              <p className="mt-4 text-sm leading-relaxed text-white/55">
                {siteConfig.contact.responseTime}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {siteConfig.contact.note}
              </p>
            </div>
          </Reveal>

          {socialLinks.length > 0 ? (
            <Reveal delay={0.14} y={20}>
              <div className="rounded-[1.25rem] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
                <h3 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-white/50">
                  Elsewhere
                </h3>
                <ul className="mt-4 space-y-3">
                  {socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-gold"
                      >
                        {social.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}

          <Reveal delay={0.2} y={20}>
            <div className="rounded-[1.25rem] border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7">
              <h3 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-white/50">
                Explore first
              </h3>
              <ul className="mt-4 space-y-3">
                {navLinks
                  .filter((link) => link.href !== "/contact")
                  .map((link) => (
                    <li key={link.href}>
                      <Link
                        href={route(link.href)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-gold"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
