"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

const INTERACTIVE_SELECTOR =
  "a[href], button:not([disabled]), input, textarea, select, [role='button'], [data-cursor='interactive']";

const POINTER_QUERY = "(pointer: fine) and (hover: hover)";

function subscribeToPointer(callback: () => void) {
  const query = window.matchMedia(POINTER_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return window.matchMedia(POINTER_QUERY).matches;
}

/** Server render never shows the cursor, so there is no hydration mismatch. */
function getServerPointerSnapshot() {
  return false;
}

/**
 * Subtle pointer follower for fine-pointer devices only.
 *
 * Design decisions:
 * - The native cursor is never hidden, so interaction cues and OS accessibility
 *   settings keep working.
 * - `mix-blend-difference` keeps the ring visible over both light and dark
 *   sections without a second code path.
 * - Touch devices and reduced-motion users never mount it. Capability is read
 *   through `useSyncExternalStore` instead of being mirrored into state.
 */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const hasFinePointer = useSyncExternalStore(
    subscribeToPointer,
    getPointerSnapshot,
    getServerPointerSnapshot,
  );
  const enabled = hasFinePointer && !shouldReduceMotion;

  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const ringX = useSpring(x, { stiffness: 320, damping: 34, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 320, damping: 34, mass: 0.45 });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target;
      setInteractive(
        target instanceof Element
          ? Boolean(target.closest(INTERACTIVE_SELECTOR))
          : false,
      );
    };

    const handlePointerLeave = () => setVisible(false);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] hidden mix-blend-difference lg:block"
    >
      {/* Lagging outer ring — expands over interactive elements. */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute left-0 top-0"
      >
        <motion.span
          animate={{
            scale: interactive ? 1.75 : 1,
            opacity: visible ? (interactive ? 1 : 0.55) : 0,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="-ml-4 -mt-4 block h-8 w-8 rounded-full border border-white"
        />
      </motion.div>

      {/* Precise inner dot. */}
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <span
          className="-ml-[3px] -mt-[3px] block h-1.5 w-1.5 rounded-full bg-white transition-opacity duration-200"
          style={{ opacity: visible ? 1 : 0 }}
        />
      </motion.div>
    </div>
  );
}
