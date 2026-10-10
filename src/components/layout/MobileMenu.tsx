"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { forwardRef } from "react";
import { ArrowRight, Mail } from "@/components/ui/icons";
import { route } from "@/lib/routes";
import type { NavLink } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  links: NavLink[];
  isActive: (link: NavLink) => boolean;
  email: string;
  onNavigate: () => void;
}

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const MobileMenu = forwardRef<HTMLDivElement, MobileMenuProps>(
  function MobileMenu(
    { open, links, isActive, email, onNavigate },
    ref,
  ) {
    return (
      <AnimatePresence>
        {open ? (
          <motion.div
            ref={ref}
            id="mobile-menu"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-canvas lg:hidden"
          >
            <div
              aria-hidden="true"
              className="blueprint-grid pointer-events-none absolute inset-0 opacity-60"
            />

            <motion.nav
              aria-label="Mobile"
              variants={listVariants}
              initial="hidden"
              animate="show"
              className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-28"
            >
              <ul className="flex flex-col gap-1">
                {links.map((link) => {
                  const active = isActive(link);
                  return (
                    <motion.li key={link.href} variants={itemVariants}>
                      <Link
                        href={route(link.href)}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex items-center justify-between border-b border-line py-4 font-display text-[1.75rem] font-semibold tracking-tight transition-colors",
                          active ? "text-accent" : "text-ink hover:text-accent",
                        )}
                      >
                        {link.label}
                        <ArrowRight className="h-5 w-5 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:-translate-x-1" />
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div variants={itemVariants} className="mt-10 space-y-4">
                <Link
                  href={route("/contact")}
                  onClick={onNavigate}
                  className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-ink text-[0.9375rem] font-medium text-white transition-colors hover:bg-accent"
                >
                  Let&apos;s Work Together
                  <ArrowRight />
                </Link>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center justify-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  <Mail />
                  {email}
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    );
  },
);
