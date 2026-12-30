/** The public legal pages. `key` is the label in the `common` messages. Client-safe: no env here (see legal-operator.ts). */
export const LEGAL_PAGES: readonly { href: string; label: string; key: "privacy" | "terms" }[] = [
  { href: "/privacy", label: "Privacy", key: "privacy" },
  { href: "/terms", label: "Terms", key: "terms" },
];

/** Shown on both pages. Change it whenever their text changes. */
export const LEGAL_UPDATED = "30 December 2026";
