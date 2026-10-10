"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { skillCategories, tierDescriptions, tierLabels } from "@/data/skills";
import { EASE_OUT } from "@/lib/motion";
import type { SkillTier } from "@/lib/types";
import { cn } from "@/lib/utils";

const tierDepth: Record<SkillTier, number> = {
  core: 3,
  working: 2,
  exploring: 1,
};

const tierOrder: SkillTier[] = ["core", "working", "exploring"];

export function SkillExplorer() {
  const [activeId, setActiveId] = useState(skillCategories[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeCategory =
    skillCategories.find((category) => category.id === activeId) ??
    skillCategories[0];

  function selectTab(index: number) {
    const next = (index + skillCategories.length) % skillCategories.length;
    setActiveId(skillCategories[next].id);
    tabRefs.current[next]?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        selectTab(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        selectTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0);
        break;
      case "End":
        event.preventDefault();
        selectTab(skillCategories.length - 1);
        break;
      default:
        break;
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Skill categories"
        className="flex flex-wrap gap-2"
      >
        {skillCategories.map((category, index) => {
          const isActive = category.id === activeCategory.id;
          return (
            <button
              key={category.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`skill-tab-${category.id}`}
              aria-selected={isActive}
              aria-controls={`skill-panel-${category.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(category.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "relative inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300",
                isActive
                  ? "text-white"
                  : "border border-line bg-paper text-ink-muted hover:border-ink/25 hover:text-ink",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="skill-tab-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                />
              ) : null}
              <span className="relative">{category.title}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`skill-panel-${activeCategory.id}`}
        aria-labelledby={`skill-tab-${activeCategory.id}`}
        tabIndex={0}
        className="mt-8 rounded-[1.5rem] border border-line bg-paper p-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-8"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              {activeCategory.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {activeCategory.summary}
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategory.skills.map((skill, index) => (
                <motion.li
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: EASE_OUT,
                  }}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-canvas px-4 py-3.5 transition-colors duration-300 hover:border-accent/40 hover:bg-accent-soft/50"
                >
                  <span className="text-sm font-medium text-ink">
                    {skill.name}
                  </span>
                  <span className="flex flex-col items-end gap-1.5">
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.16em] text-muted">
                      {tierLabels[skill.tier]}
                    </span>
                    <span aria-hidden="true" className="flex items-center gap-1">
                      {[1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={cn(
                            "h-1 w-3.5 rounded-full transition-colors",
                            step <= tierDepth[skill.tier]
                              ? "bg-accent"
                              : "bg-line-strong",
                          )}
                        />
                      ))}
                    </span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        {tierOrder.map((tier) => (
          <div key={tier} className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-1.5 flex items-center gap-1">
              {[1, 2, 3].map((step) => (
                <span
                  key={step}
                  className={cn(
                    "h-1 w-3 rounded-full",
                    step <= tierDepth[tier] ? "bg-accent" : "bg-line-strong",
                  )}
                />
              ))}
            </span>
            <div>
              <dt className="text-sm font-medium text-ink">
                {tierLabels[tier]}
              </dt>
              <dd className="text-xs text-muted">{tierDescriptions[tier]}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
