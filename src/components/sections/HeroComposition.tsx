"use client";

import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";

interface HeroCompositionProps {
  /** Normalised pointer position from the hero, in the range -0.5 → 0.5. */
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

const codeLines: Array<Array<{ text: string; tone: "keyword" | "string" | "plain" | "comment" }>> = [
  [
    { text: "const", tone: "keyword" },
    { text: " brand = ", tone: "plain" },
    { text: '"Asif Web Developer"', tone: "string" },
    { text: ";", tone: "plain" },
  ],
  [{ text: "", tone: "plain" }],
  [
    { text: "const", tone: "keyword" },
    { text: " stack = [", tone: "plain" },
    { text: '"Next.js"', tone: "string" },
    { text: ", ", tone: "plain" },
    { text: '"React"', tone: "string" },
    { text: ", ", tone: "plain" },
    { text: '"TypeScript"', tone: "string" },
    { text: "];", tone: "plain" },
  ],
  [{ text: "", tone: "plain" }],
  [
    { text: "// design first, then build", tone: "comment" },
  ],
  [
    { text: "export function", tone: "keyword" },
    { text: " create(idea) {", tone: "plain" },
  ],
  [
    { text: "  return", tone: "keyword" },
    { text: " ship(design(idea));", tone: "plain" },
  ],
  [{ text: "}", tone: "plain" }],
];

const toneClasses: Record<string, string> = {
  keyword: "text-accent",
  string: "text-ink-soft",
  plain: "text-ink",
  comment: "text-muted",
};

/**
 * Hero visual: layered UI fragments on a blueprint panel that drift with the
 * pointer. Depth comes from two opposing parallax layers rather than a
 * decorative gradient, and everything here is inert (aria-hidden) so the
 * heading stays the first meaningful thing a screen reader reaches.
 */
export function HeroComposition({
  pointerX,
  pointerY,
}: HeroCompositionProps) {
  const smoothX = useSpring(pointerX, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });
  const smoothY = useSpring(pointerY, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });

  const backX = useTransform(smoothX, (value) => value * 14);
  const backY = useTransform(smoothY, (value) => value * 14);
  const frontX = useTransform(smoothX, (value) => value * -24);
  const frontY = useTransform(smoothY, (value) => value * -24);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[32rem] lg:mx-0 lg:max-w-none"
    >
      <div className="relative aspect-[4/4] w-full overflow-hidden rounded-[2rem] border border-line bg-paper shadow-soft sm:aspect-[4/3.5]">
        <div className="blueprint-grid absolute inset-0 opacity-70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 88% 6%, rgba(37,99,235,0.12), transparent 62%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(90% 70% at 0% 100%, rgba(245,185,66,0.14), transparent 60%)",
          }}
        />

        {/* Back layer — the code window */}
        <motion.div style={{ x: backX, y: backY }} className="absolute inset-0">
          <div className="absolute left-4 right-4 top-6 overflow-hidden rounded-2xl border border-line bg-white/92 shadow-soft backdrop-blur-sm sm:left-10 sm:right-auto sm:top-12 sm:w-[21rem]">
            <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-gold/70" />
              <span className="ml-2 truncate font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-muted">
                asif-web-developer.ts
              </span>
            </div>
            <pre className="overflow-hidden px-4 py-4 font-mono text-[0.6875rem] leading-[1.75] sm:text-xs">
              <code>
                {codeLines.map((line, lineIndex) => (
                  <span key={lineIndex} className="block whitespace-pre">
                    {line[0].text === "" ? (
                      "\u00A0"
                    ) : (
                      line.map((token, tokenIndex) => (
                        <span
                          key={tokenIndex}
                          className={toneClasses[token.tone]}
                        >
                          {token.text}
                        </span>
                      ))
                    )}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </motion.div>

        {/* Front layer — floating status fragments */}
        <motion.div
          style={{ x: frontX, y: frontY }}
          className="absolute inset-0"
        >
          <div className="absolute bottom-5 left-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/92 px-3.5 py-2 shadow-soft backdrop-blur-sm sm:bottom-10 sm:left-10">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="pulse-dot absolute h-2 w-2 rounded-full bg-gold" />
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-ink-soft">
              Available for new projects
            </span>
          </div>

          <div className="absolute bottom-5 right-4 w-[10.5rem] rounded-2xl border border-line bg-white/92 p-3.5 shadow-soft backdrop-blur-sm sm:bottom-12 sm:right-8">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.2em] text-muted">
              Focus
            </p>
            <p className="mt-2 text-[0.8125rem] font-medium leading-snug text-ink">
              Interfaces &amp; interactive experiences
            </p>
          </div>

          <div className="absolute right-4 top-4 hidden items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3 py-1.5 sm:right-8 sm:top-8 sm:inline-flex">
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-accent-strong">
              Next.js · TypeScript
            </span>
          </div>
        </motion.div>

        {/* Corner registration marks */}
        <span className="absolute left-4 top-4 hidden h-4 w-4 border-l border-t border-ink/15 sm:block" />
        <span className="absolute bottom-4 right-4 hidden h-4 w-4 border-b border-r border-ink/15 sm:block" />
      </div>
    </div>
  );
}
