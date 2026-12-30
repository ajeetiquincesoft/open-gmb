import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { PublicFrame } from "../../components/legal/legal-page";
import { buttonClass, linkClass } from "../../components/ui";
import { legalOperator } from "../../lib/legal-operator";

export const metadata: Metadata = { title: "OpenGMB | Manage Google Business Profiles", description: "Manage Google Business Profile reviews, posts, photos and business details in one place." };

const FEATURES = [
  { title: "Reviews", text: "Read Google reviews for every location, write replies and approve them before they go out." },
  { title: "Posts and photos", text: "Prepare, schedule and publish updates and photos to your profiles." },
  { title: "Business details", text: "Keep hours, contact details and services correct, and see when something changes." },
  { title: "Performance", text: "See how people find each location, and share reports." },
];

// What "/" shows to signed-out visitors (proxy.ts rewrites it here). Public, no login.
export default async function SiteHomePage() {
  await connection(); // the operator is read from runtime env, not baked in at build
  const op = legalOperator();
  return (
    <PublicFrame>
      <section className="flex flex-col items-start gap-4 py-4">
        <h1 className="font-display text-[32px] leading-[38px] font-extrabold">Manage your Google Business Profiles in one place</h1>
        <p className="max-w-[64ch] text-base leading-7 text-muted-foreground">
          OpenGMB helps businesses and agencies answer reviews, publish posts and keep business details up to date on Google. This server is run by {op.name}.
        </p>
        <Link href="/sign-in" className={buttonClass}>Sign in</Link>
      </section>
      <ul className="grid gap-3 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <li key={f.title} className="rounded-xl border border-border p-4">
            <h2 className="font-display text-lg font-bold">{f.title}</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{f.text}</p>
          </li>
        ))}
      </ul>
      <section className="flex max-w-[64ch] flex-col gap-2">
        <h2 className="font-display text-lg font-bold">How your Google data is used</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          You choose which Google account to connect. OpenGMB uses that access to show your profiles, reviews and performance, and to send the changes you approve. You can disconnect at any time. Read the{" "}
          <Link href="/privacy" className={linkClass}>Privacy Policy</Link> and <Link href="/terms" className={linkClass}>Terms of Service</Link>.
        </p>
      </section>
    </PublicFrame>
  );
}
