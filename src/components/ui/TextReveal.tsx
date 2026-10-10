"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT, wordReveal } from "@/lib/motion";

type TextRevealTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface TextRevealProps {
  text: string;
  as?: TextRevealTag;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  /**
   * Cinematic mode: words rise from a blur instead of a plain rise. Reserved
   * for hero-scale headings where the extra weight earns its keep.
   */
  cinematic?: boolean;
}

/**
 * Word-by-word heading reveal with an alternating x-drift: odd words drift in
 * from the left, even words from the right, converging as they rise. The
 * offsets stay small (±30px at desktop scale) so the effect reads as one
 * coherent headline rather than scattered pieces.
 *
 * The visible words are hidden from assistive tech and a single readable copy
 * of the full string is exposed instead, so screen readers never announce a
 * heading word by word.
 */
export function TextReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.07,
  once = true,
  cinematic = false,
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const Tag = as;
  const words = text.split(" ").filter(Boolean);

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} data-reveal="">
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hidden"
        whileInView="show"
        viewport={{ once, amount: 0.35 }}
        variants={{
          hidden: {},
          show: {
            transition: { staggerChildren: stagger, delayChildren: delay },
          },
        }}
      >
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            className="inline-block"
            variants={
              cinematic
                ? {
                    hidden: { opacity: 0, y: "0.55em", filter: "blur(10px)" },
                    show: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.8, ease: EASE_OUT },
                    },
                  }
                : {
                    ...wordReveal,
                    hidden: {
                      ...wordReveal.hidden,
                      x: index % 2 === 0 ? -12 : 12,
                    },
                    show: {
                      ...wordReveal.show,
                      x: 0,
                      transition: { duration: 0.66, ease: EASE_OUT },
                    },
                  }
            }
            transition={{ duration: 0.66, ease: EASE_OUT }}
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
