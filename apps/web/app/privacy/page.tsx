import type { Metadata } from "next";
import { connection } from "next/server";
import { ContactText, ExternalLink, LegalPage, LegalSection } from "../../components/legal/legal-page";
import { legalOperator } from "../../lib/legal-operator";

export const metadata: Metadata = { title: "Privacy Policy | OpenGMB", description: "What OpenGMB collects, how it uses Google data, and how to have it deleted." };

// Public, no login. Every statement here describes what the code does: when that changes, change this text and LEGAL_UPDATED.
export default async function PrivacyPage() {
  await connection(); // the operator is read from runtime env, not baked in at build
  const op = legalOperator();
  return (
    <LegalPage title="Privacy Policy">
      <p>
        OpenGMB is a tool for managing Google Business Profiles: reviews, replies, posts, photos, business details and performance.
        This server is run by {op.name} (&ldquo;we&rdquo;). This policy explains what we collect, why, who receives it and how to have it deleted.
      </p>

      <LegalSection title="What we collect">
        <ul>
          <li><strong>Your account:</strong> name, email address, a hashed password if you use one, two-factor settings, and your role.</li>
          <li><strong>Sign-in sessions:</strong> IP address, browser details and times, used to keep your account secure.</li>
          <li><strong>Your work in the app:</strong> replies, posts, notes, uploaded images, reports and settings, with a log of who did what and when.</li>
          <li><strong>Google Business Profile data,</strong> once someone connects a Google account. The next section lists it.</li>
          <li><strong>Review request contacts:</strong> if a business sends review request emails, the recipients&rsquo; details entered for that campaign, whether they used the link, and any request to stop receiving them.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Google data">
        <p>When you connect a Google account, Google asks you to approve access to your email address and to manage your Business Profiles. With that access we:</p>
        <ul>
          <li>store the connected account&rsquo;s email address and Google account ID, and an access credential (refresh token) that is encrypted before it is saved. We never see your Google password;</li>
          <li>read and store your business locations and their details, reviews (including reviewer names, profile photo links, ratings and text), replies, posts, photos and performance figures;</li>
          <li>send replies, posts, photos and profile changes to Google when an authorized user approves them, or under an automatic approval rule that your organization has turned on.</li>
        </ul>
        <p>We use Google data only to provide and secure these features. We do not sell it, use it for advertising, or use it to train general AI models.</p>
        <p>
          OpenGMB&rsquo;s use and transfer to any other app of information received from Google APIs will adhere to the{" "}
          <ExternalLink href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</ExternalLink>, including the Limited Use requirements.
        </p>
      </LegalSection>

      <LegalSection title="Who receives data">
        <p>People in your organization see data according to their role. Outside it, data goes only to the services needed to run the features in use:</p>
        <ul>
          <li><strong>Google,</strong> to read and update Business Profiles and, if you choose it, to sign you in.</li>
          <li><strong>Hosting and network providers</strong> that run this server and carry its traffic.</li>
          <li><strong>Anthropic,</strong> only if AI features are turned on: review text, business details and your instructions, to write drafts, summaries and topic labels.</li>
          <li><strong>OpenAI and Pixabay,</strong> only if turned on: image descriptions or search words for post images.</li>
          <li><strong>DataForSEO,</strong> only if turned on: business names, search terms and map locations, for rank tracking and keyword research.</li>
          <li><strong>Resend,</strong> only if email is turned on: recipient addresses and message content.</li>
          <li><strong>An error-tracking service,</strong> only if turned on: technical details of errors in the app.</li>
          <li><strong>Apps you connect yourself,</strong> such as webhooks, API tokens or AI assistants, which receive the data you allow.</li>
        </ul>
        <p>Report links, location pages and review links that a user publishes can be opened by anyone who has the address. We may also disclose data when the law requires it.</p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          We use cookies to keep you signed in, to complete sign-in and Google connection steps, and to remember your theme, language, layout and selected client.
          There are no advertising or analytics cookies.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep it">
        <ul>
          <li>You are signed out after 2 hours without activity, and after 12 hours at most.</li>
          <li>Account and business data is kept while the account or client is in use, until it is deleted as described below.</li>
          <li>The activity log is kept after a client is deleted, as a security record. Copies in server backups can remain until those backups are replaced.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Your choices and deletion">
        <ul>
          <li><strong>Disconnect Google:</strong> Settings, then Google connection. We delete the stored credential and ask Google to revoke it. You can also remove access in your <ExternalLink href="https://myaccount.google.com/connections">Google Account</ExternalLink>. Data already imported stays until it is deleted.</li>
          <li><strong>Download or delete a client&rsquo;s data:</strong> Settings, then Privacy and data. Only an owner can delete. This does not remove anything from Google itself.</li>
          <li><strong>Review request emails:</strong> every email has an unsubscribe link.</li>
          <li><strong>Anything else,</strong> including access to, correction of or deletion of your own details, or a review of yours that is stored here: contact us. Depending on where you live, you may have more rights under local law, including the right to complain to a data protection authority.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          Google credentials are encrypted, passwords are hashed, access depends on role, and two-factor sign-in is available.
          No system is completely secure, so we cannot promise that a breach will never happen.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>This service is for businesses. It is not meant for children, and we do not knowingly create accounts for them.</p>
      </LegalSection>

      <LegalSection title="Changes and contact">
        <p>If this policy changes, the new version appears here with a new date.</p>
        <ContactText operator={op} />
      </LegalSection>
    </LegalPage>
  );
}
