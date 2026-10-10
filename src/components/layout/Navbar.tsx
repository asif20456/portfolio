"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ButtonLink } from "@/components/ui/Button";
import { Close, Menu } from "@/components/ui/icons";
import { navLinks, siteConfig } from "@/data/site";
import { route } from "@/lib/routes";
import type { NavLink } from "@/lib/types";
import { cn } from "@/lib/utils";

function isNavLinkActive(pathname: string, link: NavLink): boolean {
  if (link.href === "/") {
    return pathname === "/";
  }
  if (pathname === link.href || pathname.startsWith(`${link.href}/`)) {
    return true;
  }
  return (link.matchPrefixes ?? []).some((prefix) =>
    pathname.startsWith(prefix),
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const hasOpenedRef = useRef(false);

  const isActive = (link: NavLink) => isNavLinkActive(pathname, link);

  // Compact the bar once the page has moved off the top.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll while the panel is open.
  useEffect(() => {
    if (!open) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Escape and browser back/forward close the panel; focus is moved into the
  // panel and restored to the toggle on close. Navigation itself closes the
  // panel through each link's onClick handler.
  useEffect(() => {
    if (!open) {
      if (hasOpenedRef.current) {
        toggleRef.current?.focus();
      }
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const handlePopState = () => setOpen(false);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);
    panelRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [open]);

  useEffect(() => {
    hasOpenedRef.current = open;
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "nav-enter fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-out",
          scrolled
            ? "border-b border-line bg-canvas/85 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between transition-[height] duration-500 ease-out",
              scrolled ? "h-16" : "h-20",
            )}
          >
            <Link
              href={route("/")}
              aria-label={`${siteConfig.brand} — home`}
              className="group flex shrink-0 items-center gap-2.5"
            >
              <span className="grid h-9 w-9 place-items-center rounded-[0.625rem] bg-ink font-display text-sm font-bold text-white transition-colors duration-300 group-hover:bg-accent">
                A
              </span>
              <span className="leading-[1.15]">
                <span className="block font-display text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-ink sm:text-xs">
                  Asif
                </span>
                <span className="block font-display text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-accent sm:text-xs">
                  Web Developer
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {navLinks.map((link) => {
                  const active = isActive(link);
                  return (
                    <li key={link.href} className="relative">
                      <Link
                        href={route(link.href)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300",
                          active ? "text-ink" : "text-muted hover:text-ink",
                        )}
                      >
                        {active ? (
                          <motion.span
                            layoutId="nav-active-pill"
                            aria-hidden="true"
                            className="absolute inset-0 rounded-full bg-ink/[0.06]"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                          />
                        ) : null}
                        <span className="relative">{link.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ButtonLink
                href="/contact"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Let&apos;s Work Together
              </ButtonLink>

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid h-10 w-10 place-items-center rounded-full border border-line-strong bg-paper text-ink transition-colors duration-300 hover:border-ink/35 lg:hidden"
              >
                {open ? (
                  <Close className="h-[1.125rem] w-[1.125rem]" />
                ) : (
                  <Menu className="h-[1.125rem] w-[1.125rem]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        ref={panelRef}
        open={open}
        links={navLinks}
        isActive={isActive}
        email={siteConfig.contact.email}
        onNavigate={() => setOpen(false)}
      />
    </>
  );
}
