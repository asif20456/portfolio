import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { ArrowRight, Mail } from "@/components/ui/icons";
import { siteConfig } from "@/data/site";

interface CtaBannerProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export function CtaBanner({
  eyebrow = "Next step",
  heading = "Let's build something worth remembering.",
  description = "Tell me what you are working on. Whether it is a new build or a rebuild, the first conversation is simply about the problem.",
}: CtaBannerProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(37,99,235,0.35), transparent)",
        }}
      />

      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Reveal y={12}>
              <span className="inline-flex items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.24em] text-gold">
                <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
                {eyebrow}
              </span>
            </Reveal>

            <TextReveal
              as="h2"
              text={heading}
              className="mt-5 max-w-2xl text-[1.75rem] font-semibold leading-[1.12] text-white sm:text-4xl lg:text-[2.75rem]"
            />

            <Reveal delay={0.15} y={16}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
                {description}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={16}>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <ButtonLink
                href="/contact"
                variant="invert"
                size="lg"
                icon={<ArrowRight />}
              >
                Start a project
              </ButtonLink>
              <ButtonLink
                href={`mailto:${siteConfig.contact.email}`}
                variant="ghostInvert"
                size="lg"
                icon={<Mail />}
                iconPosition="left"
              >
                Email me
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
