import { describe, expect, it } from "vitest";
import { legalOperator } from "./legal-operator";
import { LEGAL_PAGES } from "./legal";
import { isPublicPath } from "./public-paths";

describe("legal pages", () => {
  it("open without a session, and nothing under them does", () => {
    for (const p of LEGAL_PAGES) {
      expect(isPublicPath(p.href), p.href).toBe(true);
      expect(isPublicPath(`${p.href}/x`), p.href).toBe(false);
    }
  });
  it("name the operator from LEGAL_NAME, then OWNER_ORG_NAME", () => {
    expect(legalOperator({ LEGAL_NAME: " Acme Ltd ", OWNER_ORG_NAME: "acme" }).name).toBe("Acme Ltd");
    expect(legalOperator({ LEGAL_NAME: "", OWNER_ORG_NAME: "acme" }).name).toBe("acme");
    expect(legalOperator({}).name).toBe("the organization that runs this server");
  });
  it("publish only a well-formed contact address, never the owner's sign-in address", () => {
    expect(legalOperator({ LEGAL_CONTACT_EMAIL: "privacy@acme.test" }).email).toBe("privacy@acme.test");
    expect(legalOperator({ LEGAL_CONTACT_EMAIL: "not an email" }).email).toBeNull();
    expect(legalOperator({ OWNER_EMAIL: "owner@acme.test" }).email).toBeNull();
  });
});
