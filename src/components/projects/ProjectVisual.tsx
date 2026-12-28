"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { ReactNode } from "react";
import type { ProjectVisualVariant } from "@/lib/types";
import { cn } from "@/lib/utils";

const INK = "#0F172A";
const PAPER = "#FFFFFF";
const SOFT = "#F8FAFC";
const LINE = "#E2E8F0";
const GOLD = "#F5B942";

function Dots() {
  return (
    <>
      <circle cx="42" cy="39" r="4" fill={LINE} />
      <circle cx="58" cy="39" r="4" fill={LINE} />
      <circle cx="74" cy="39" r="4" fill={LINE} />
    </>
  );
}

function WindowChrome() {
  return (
    <>
      <rect
        x="20"
        y="20"
        width="360"
        height="220"
        rx="16"
        fill={PAPER}
        stroke={LINE}
      />
      <line x1="20" y1="58" x2="380" y2="58" stroke={LINE} />
      <Dots />
    </>
  );
}

function DashboardScene({ accent }: { accent: string }) {
  const tiles = [124, 214, 304];
  const rows = [80, 106, 132, 158];

  return (
    <>
      <WindowChrome />

      {/* Sidebar */}
      <rect x="20" y="58" width="86" height="182" fill={SOFT} />
      {rows.map((y, index) => (
        <rect
          key={y}
          x="36"
          y={y}
          width="54"
          height="9"
          rx="4.5"
          fill={index === 0 ? accent : LINE}
          fillOpacity={index === 0 ? 1 : 0.9}
        />
      ))}

      {/* Stat tiles */}
      {tiles.map((x, index) => (
        <g key={x}>
          <rect
            x={x}
            y="76"
            width="74"
            height="52"
            rx="10"
            fill={index === 0 ? accent : SOFT}
            fillOpacity={index === 0 ? 0.14 : 1}
            stroke={index === 0 ? accent : LINE}
          />
          <rect
            x={x + 14}
            y="90"
            width="34"
            height="7"
            rx="3.5"
            fill={index === 0 ? accent : LINE}
          />
          <rect
            x={x + 14}
            y="105"
            width="46"
            height="7"
            rx="3.5"
            fill={LINE}
          />
        </g>
      ))}

      {/* Trend chart */}
      <rect
        x="124"
        y="142"
        width="254"
        height="74"
        rx="10"
        fill={SOFT}
        stroke={LINE}
      />
      <polyline
        points="142,196 172,180 202,188 232,166 262,174 292,152 322,160 352,140"
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        className="pulse-dot"
        cx="352"
        cy="140"
        r="5"
        fill={accent}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </>
  );
}

function CalculatorScene({ accent }: { accent: string }) {
  const columns = [46, 128, 210, 292];
  const rows = [112, 158, 204];
  const accentKeys = new Set(["0-1", "1-2", "2-3"]);
  const goldKeys = new Set(["2-0"]);

  return (
    <>
      <WindowChrome />

      {/* Display */}
      <rect x="46" y="74" width="308" height="24" rx="8" fill={SOFT} />
      <rect x="58" y="82" width="96" height="8" rx="4" fill={LINE} />

      {/* Keypad */}
      {rows.map((y, rowIndex) =>
        columns.map((x, columnIndex) => {
          const key = `${rowIndex}-${columnIndex}`;
          const isAccent = accentKeys.has(key);
          const isGold = goldKeys.has(key);
          return (
            <rect
              key={key}
              x={x}
              y={y}
              width="62"
              height="32"
              rx="9"
              fill={isAccent ? accent : isGold ? GOLD : SOFT}
              fillOpacity={isAccent ? 0.16 : 1}
              stroke={isAccent ? accent : isGold ? GOLD : LINE}
            />
          );
        }),
      )}

      {/* Result chip */}
      <rect
        x="46"
        y="204"
        width="120"
        height="32"
        rx="9"
        fill={INK}
      />
      <rect x="60" y="216" width="62" height="8" rx="4" fill={PAPER} fillOpacity="0.9" />
      <circle
        className="pulse-dot"
        cx="342"
        cy="220"
        r="6"
        fill={GOLD}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </>
  );
}

function TimeScene({ accent }: { accent: string }) {
  const ticks = Array.from({ length: 12 }, (_, index) => index * 30);

  return (
    <>
      <WindowChrome />

      <circle cx="200" cy="146" r="82" fill={SOFT} stroke={LINE} />

      {ticks.map((angle) => (
        <line
          key={angle}
          x1="200"
          y1="72"
          x2="200"
          y2={angle % 90 === 0 ? "84" : "79"}
          stroke={LINE}
          strokeWidth={angle % 90 === 0 ? 3 : 2}
          strokeLinecap="round"
          transform={`rotate(${angle} 200 146)`}
        />
      ))}

      {/* Seconds arc */}
      <path
        d="M200 64 A82 82 0 0 1 271 105"
        fill="none"
        stroke={accent}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Hands */}
      <line
        x1="200"
        y1="146"
        x2="200"
        y2="94"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <line
        x1="200"
        y1="146"
        x2="246"
        y2="176"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="200" cy="146" r="7" fill={INK} />
      <circle
        className="pulse-dot"
        cx="200"
        cy="146"
        r="4"
        fill={accent}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
    </>
  );
}

function QuizScene({ accent }: { accent: string }) {
  const options = [80, 124, 168, 212];

  return (
    <>
      <WindowChrome />

      {/* Progress */}
      <rect x="42" y="76" width="316" height="8" rx="4" fill={LINE} />
      <rect x="42" y="76" width="188" height="8" rx="4" fill={accent} />

      {/* Options */}
      {options.map((y, index) => {
        const selected = index === 0;
        return (
          <g key={y}>
            <rect
              x="42"
              y={y}
              width="316"
              height="34"
              rx="10"
              fill={selected ? accent : SOFT}
              fillOpacity={selected ? 0.13 : 1}
              stroke={selected ? accent : LINE}
            />
            <circle
              cx="62"
              cy={y + 17}
              r="7"
              fill={selected ? accent : PAPER}
              stroke={selected ? accent : LINE}
            />
            <rect
              x="82"
              y={y + 13}
              width={selected ? 148 : 122 + index * 18}
              height="8"
              rx="4"
              fill={selected ? accent : LINE}
            />
          </g>
        );
      })}
    </>
  );
}

const scenes: Record<
  ProjectVisualVariant,
  (props: { accent: string }) => ReactNode
> = {
  dashboard: DashboardScene,
  calculator: CalculatorScene,
  time: TimeScene,
  quiz: QuizScene,
};

/** Fine-pointer + hover capability, re-evaluated if the setup changes. */
function useFinePointer() {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return fine;
}

/**
 * Decorative, code-generated scene for a project.
 *
 * Phase 1 has no screenshots, and shipping placeholder image files would mean
 * broken or misleading visuals. These scenes are drawn from the project's own
 * accent colour instead, and `Project.coverImage` is ready for Phase 2 to
 * override them with real captures.
 *
 * Hover system (fine pointers only): the card lifts, the border picks up the
 * accent, the inner scene scales up a touch, and a soft glow follows the
 * cursor. The glow stays inside the card and is kept deliberately faint —
 * ambience, not neon.
 */
export function ProjectVisual({
  variant,
  accent,
  coverImage,
  title = "Project",
  className,
}: ProjectVisualProps) {
  const Scene = scenes[variant];
  const shouldReduceMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const glowEnabled = finePointer && !shouldReduceMotion;

  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glowSmoothX = useSpring(glowX, { stiffness: 170, damping: 26, mass: 0.5 });
  const glowSmoothY = useSpring(glowY, { stiffness: 170, damping: 26, mass: 0.5 });

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!glowEnabled) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    glowX.set(event.clientX - bounds.left);
    glowY.set(event.clientY - bounds.top);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn(
        "group relative overflow-hidden rounded-[1.5rem] border border-line bg-paper transition-[translate,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-lift",
        className,
      )}
    >
      {/* Accent wash — deepens slightly on hover. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.09] transition-opacity duration-500 group-hover:opacity-[0.16]"
        style={{
          background: `radial-gradient(110% 80% at 12% 0%, ${accent}, transparent 62%)`,
        }}
      />
      {coverImage ? (
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={coverImage}
            alt={`${title} live website screenshot`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 700px"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
        </div>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="blueprint-grid absolute inset-0 opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          >
            <svg
              viewBox="0 0 400 260"
              role="presentation"
              className="drift relative block h-full w-full"
            >
              <Scene accent={accent} />
            </svg>
          </div>
        </>
      )}

      {/* Cursor-following glow — rendered for fine pointers only. */}
      {glowEnabled ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ x: glowSmoothX, y: glowSmoothY }}
        >
          <div
            className="absolute left-0 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: `radial-gradient(closest-side, ${accent}24, transparent 72%)`,
            }}
          />
        </motion.div>
      ) : null}
    </div>
  );
}

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
  accent: string;
  coverImage?: string | null;
  title?: string;
  className?: string;
}
