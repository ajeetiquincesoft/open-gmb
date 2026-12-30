export type LegalOperator = { name: string; email: string | null };

/** Who runs this server, for /privacy and /terms. Server only, read at request time: LEGAL_NAME (else OWNER_ORG_NAME) and LEGAL_CONTACT_EMAIL. */
export function legalOperator(env: Record<string, string | undefined> = process.env): LegalOperator {
  const email = env.LEGAL_CONTACT_EMAIL?.trim() ?? "";
  return {
    name: env.LEGAL_NAME?.trim() || env.OWNER_ORG_NAME?.trim() || "the organization that runs this server",
    // OWNER_EMAIL is a sign-in address, so it is never published as a fallback.
    email: /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email) ? email : null,
  };
}
