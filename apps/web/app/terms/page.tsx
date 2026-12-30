import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ContactText, ExternalLink, LegalPage, LegalSection } from "../../components/legal/legal-page";
import { legalOperator } from "../../lib/legal-operator";

export const metadata: Metadata = { title: "Terms of Service | OpenGMB", description: "The terms for using this OpenGMB server." };

// Public, no login.
export default async function TermsPage() {
  await connection(); // the operator is read from runtime env, not baked in at build
  const op = legalOperator();
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms cover your use of this OpenGMB server, which is run by {op.name} (&ldquo;we&rdquo;). By using it, you agree to them.
        If you use it for a company, you confirm that you may accept them on its behalf.
      </p>

      <LegalSection title="The service">
        <p>
          OpenGMB helps businesses and agencies manage Google Business Profiles: reading and answering reviews, publishing posts and photos, editing business details and viewing performance.
          It is an independent tool. Google does not run, sponsor or endorse it.
        </p>
      </LegalSection>

      <LegalSection title="Your account">
        <ul>
          <li>Accounts are given out by us or by your organization. There is no public sign-up.</li>
          <li>Keep your password, two-factor codes and API tokens private, and tell us quickly if someone else may have used your account.</li>
          <li>You are responsible for what is done through your account, including by apps and AI assistants you connect to it.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Google Business Profiles">
        <ul>
          <li>Connect only profiles that you own or are authorized to manage.</li>
          <li>Follow Google&rsquo;s rules, including the <ExternalLink href="https://support.google.com/business/answer/3038177">Business Profile guidelines</ExternalLink> and its review policies.</li>
          <li>Approved replies, posts, photos and edits go to your live profile and can be seen by the public. Check them before you approve them, and take care before turning on automatic approval.</li>
          <li>Google may reject, change, delay or remove content, or suspend a profile. We do not control those decisions.</li>
        </ul>
      </LegalSection>

      <LegalSection title="What you must not do">
        <ul>
          <li>Post fake or misleading content, buy or reward reviews, or ask only happy customers for reviews.</li>
          <li>Email people without the permission or other legal basis you need.</li>
          <li>Break the law, or infringe someone else&rsquo;s rights or privacy.</li>
          <li>Try to access other people&rsquo;s data, get around limits or security, or disrupt the service.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Your content">
        <p>
          Your content stays yours. You allow us to store, process and send it as needed to run the service for you, including to Google and the other services listed in the{" "}
          <Link href="/privacy" className="font-semibold text-brand-text underline underline-offset-2">Privacy Policy</Link>. You confirm that you have the right to use what you upload.
        </p>
      </LegalSection>

      <LegalSection title="AI drafts, rankings and reports">
        <p>AI drafts can be wrong, so read them before use. Rankings, scores and reports are estimates based on data from others. They are not professional advice and do not promise any result.</p>
      </LegalSection>

      <LegalSection title="Availability and ending access">
        <ul>
          <li>We may change, pause or stop the service or any part of it. Features that depend on Google or other providers can stop working if those providers change something.</li>
          <li>You can stop using the service at any time and disconnect your Google account in Settings.</li>
          <li>We may suspend access that breaks these terms or puts the service or other people at risk.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Warranty and liability">
        <p>
          The service is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, as far as the law allows.
          As far as the law allows, we are not liable for indirect losses, or for lost profits, data, reviews, rankings or business, that come from using the service.
          Nothing here limits liability or consumer rights that cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection title="Software license">
        <p>OpenGMB is open-source software under the MIT license. That license covers the code; these terms cover your use of this server.</p>
      </LegalSection>

      <LegalSection title="Law, changes and contact">
        <p>
          Unless a signed agreement between us says otherwise, the law of the place where {op.name} is established applies.
          If these terms change, the new version appears here with a new date, and continuing to use the service means you accept it.
        </p>
        <ContactText operator={op} />
      </LegalSection>
    </LegalPage>
  );
}
