/**
 * Tiny class-name joiner. Kept dependency-free on purpose — the project only
 * needs concatenation, not Tailwind conflict resolution.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
