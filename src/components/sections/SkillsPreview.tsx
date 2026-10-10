import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { ArrowRight } from "@/components/ui/icons";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

export function SkillsPreview() {
  return (
    <Section id="skills" tone="paper" size="lg">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Skills"
          index="03"
          title="The tools I build with."
          description="Grouped by discipline rather than ranked by an arbitrary number. The interactive breakdown, including honest depth levels, lives on the skills page."
          className="lg:max-w-2xl"
        />
        <Reveal delay={0.15} y={14}>
          <ButtonLink href="/skills" variant="secondary" icon={<ArrowRight />}>
            Explore the full stack
          </ButtonLink>
        </Reveal>
      </div>

      <ul className="mt-12 grid gap-6 lg:grid-cols-3">
        {skillCategories.map((category, index) => (
          <li key={category.id} className="group">
            <Reveal delay={index * 0.08} y={20} className="h-full">
              <div className="flex h-full flex-col rounded-[1.25rem] border border-line bg-canvas p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent/30 hover:shadow-soft sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-accent transition-transform duration-300 ease-out group-hover:translate-x-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 -translate-x-1 text-accent opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink transition-transform duration-300 ease-out group-hover:translate-x-1">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {category.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <Tag>{skill.name}</Tag>
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-6 block h-0.5 origin-left rounded-full bg-accent/70 transition-transform duration-500 ease-out",
                  )}
                  style={{ transform: "scaleX(0.25)" }}
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
