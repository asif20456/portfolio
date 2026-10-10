import type { ReactNode } from "react";

/**
 * Per-route entrance wrapper.
 *
 * This is deliberately CSS-only rather than a Framer Motion component: the
 * animation must run even if the client bundle is slow or unavailable, and
 * reduced-motion users get an instant paint via the global media query.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
