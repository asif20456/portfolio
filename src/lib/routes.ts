import type { Route } from "next";

/**
 * Single place where a project slug becomes a navigable route. Keeping this
 * here means Next's typed routes stay satisfied without casting in components.
 */
export function projectHref(slug: string): Route {
  return `/projects/${slug}` as Route;
}

/** Narrow a plain string from static data into a typed route. */
export function route(href: string): Route {
  return href as Route;
}
