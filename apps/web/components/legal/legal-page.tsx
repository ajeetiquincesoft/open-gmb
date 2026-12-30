import Link from "next/link";
import type { ReactNode } from "react";
import { LEGAL_PAGES, LEGAL_UPDATED } from "../../lib/legal";
import type { LegalOperator } from "../../lib/legal-operator";
import { ShareFrame } from "../share/share-frame";
import { linkClass } from "../ui";

/** Frame of the public home, privacy and terms pages. */
export function PublicFrame({ children }: { children: ReactNode }) {
  return (
    <ShareFrame
      brand={null}
      right={
        <nav aria-label="Site" className="flex items-center gap-4">
          <Link href="/" className={linkClass}>Home</Link>
          <Link href="/sign-in" className={linkClass}>Sign in</Link>
        </nav>
      }
      footer={
        <nav aria-label="Legal" className="flex gap-4">
          {LEGAL_PAGES.map((p) => (
            <Link key={p.href} href={p.href} className={linkClass}>{p.key === "privacy" ? "Privacy Policy" : "Terms of Service"}</Link>
          ))}
        </nav>
      }
    >
      {children}
    </ShareFrame>
  );
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <PublicFrame>
      <article className="flex max-w-[72ch] flex-col gap-7 text-base leading-7">
        <header>
          <h1 className="font-display text-[28px] leading-[34px] font-extrabold">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Last updated: {LEGAL_UPDATED}</p>
        </header>
        {children}
      </article>
    </PublicFrame>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 [&_ul]:ml-5 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5">
      <h2 className="font-display text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className="font-semibold text-brand-text underline underline-offset-2">
      {children}
    </a>
  );
}

export function ContactText({ operator }: { operator: LegalOperator }) {
  return operator.email ? (
    <p>
      Write to {operator.name} at{" "}
      <a href={`mailto:${operator.email}`} className="font-semibold text-brand-text underline underline-offset-2">{operator.email}</a>.
    </p>
  ) : (
    <p>Contact {operator.name} through the person who gave you access to this service.</p>
  );
}
