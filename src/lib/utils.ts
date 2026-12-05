/**
 * Joins truthy class name strings cleanly without adding external dependencies.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

