"use client";

import { useEffect, useState } from "react";
import { MOBILE_QUERY } from "@/lib/motion";

/**
 * Client-side media-query hook shared by components that simplify their
 * animation behaviour on small screens.
 *
 * Starts as `false` (desktop assumption) and corrects after mount, which keeps
 * server and client markup identical for hydration; consumers should treat the
 * first paint as desktop and hide/refine purely decorative motion.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isMobile;
}
