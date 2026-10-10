import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { Check } from "@/components/ui/icons";
import { journeyStages } from "@/data/journey";

interface JourneyTimelineProps {
  /** Limit the number of stages shown (used by the home page). */
  limit?: number;
}

export function JourneyTimeline({ limit }: JourneyTimelineProps) {
  const stages = typeof limit === "number" ? journeyStages.slice(0, limit) : journeyStages;

  return (
    <ol className="relative mt-12 ml-1 space-y-12 border-l border-line pl-7 sm:ml-2 sm:pl-10">
      {stages.map((stage, index) => (
        <li key={stage.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[calc(1.75rem+5px)] top-1 grid h-[11px] w-[11px] place-items-center rounded-full border-2 border-canvas bg-accent sm:-left-[calc(2.5rem+5px)]"
          />

          <Reveal delay={index * 0.06} y={18}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-muted">
                Step {stage.index}
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
            </div>

            <h3 className="mt-3 font-display text-xl font-semibold text-ink sm:text-2xl">
              {stage.title}
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {stage.summary}
            </p>

            <ul className="mt-5 space-y-2.5">
              {stage.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  />
                  <span className="text-sm leading-relaxed text-ink-muted">
                    {detail}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {stage.technologies.map((technology) => (
                <li key={technology}>
                  <Tag>{technology}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
