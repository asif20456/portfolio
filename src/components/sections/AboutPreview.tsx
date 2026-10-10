import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";
import { aboutIntro, focusAreas } from "@/data/about";

export function AboutPreview() {
  return (
    <Section id="about" tone="paper" size="lg">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="About"
            index="02"
            title={aboutIntro.heading}
            description={aboutIntro.lead}
          />
          <Reveal delay={0.2} y={16}>
            <ButtonLink
              href="/about"
              variant="secondary"
              icon={<ArrowRight />}
              className="mt-8"
            >
              More about how I work
            </ButtonLink>
          </Reveal>
        </div>

        <div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {focusAreas.map((area, index) => (
              <li key={area.title} className="group bg-paper">
                <Reveal delay={index * 0.05} y={18} className="h-full">
                  <div className="relative flex h-full flex-col gap-3 p-6 transition-colors duration-300 hover:bg-canvas">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-accent transition-transform duration-300 ease-out group-hover:translate-x-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 -translate-x-1 text-accent opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </div>
                    <h3 className="font-display text-base font-semibold text-ink transition-transform duration-300 ease-out group-hover:translate-x-1">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {area.description}
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-auto block h-0.5 w-8 origin-left rounded-full bg-accent/70 transition-transform duration-500 ease-out group-hover:scale-x-100"
                      style={{ transform: "scaleX(0.35)" }}
                    />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-4">
            {aboutIntro.paragraphs.slice(0, 2).map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.1 + index * 0.06} y={14}>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Full narrative used by the dedicated /about route. */
export function AboutNarrative() {
  return (
    <div className="space-y-5">
      {aboutIntro.paragraphs.map((paragraph, index) => (
        <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06} y={16}>
          <p className="text-base leading-relaxed text-muted">{paragraph}</p>
        </Reveal>
      ))}
    </div>
  );
}
