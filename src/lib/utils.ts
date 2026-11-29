/**
 * Tiny class-name combiner. Filters out falsy values and joins with spaces.
 * Keeps call sites readable without adding a runtime dependency.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
