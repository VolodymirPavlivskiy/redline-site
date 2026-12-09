import Link from "next/link";
import { Prose } from "@/components/Prose";
import { apps } from "@/content/apps";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Support",
  description: "Contact Redline Inc support and report a problem with one of our apps.",
  path: "/support",
});

// Text carried over word for word from the old /support.html. Links to the
// docs now point at /apps/redline-confluence/docs.
export default function SupportPage() {
  return (
    <Prose>
      <h1>Support</h1>
      <p>Support for all Redline Inc apps:</p>
      <ul>
        {apps.map((app) => (
          <li key={app.slug}>
            <Link href={`/apps/${app.slug}`}>{app.name}</Link>
            {app.docs && (
              <>
                {" "}
                (<Link href={`/apps/${app.slug}/docs`}>documentation</Link>)
              </>
            )}
          </li>
        ))}
      </ul>

      <h2>Contact</h2>
      <p>
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p>Available 24/7. We reply within 24 hours.</p>
      <p>
        Before writing, you may find the answer in the <Link href="/apps/redline-confluence/docs">documentation</Link>,
        especially <Link href="/apps/redline-confluence/docs#known-limitations">Known limitations</Link>.
      </p>

      <h2>Reporting a bug</h2>
      <p>To help us reproduce the problem, please include:</p>
      <ul>
        <li>
          <strong>App version:</strong> in Confluence, go to <strong>Settings → Apps → Manage apps</strong> and find
          Redline.
        </li>
        <li>
          <strong>Your site:</strong> the address, for example <code>your-company.atlassian.net</code>.
        </li>
        <li>
          <strong>Steps to reproduce:</strong> what you selected, which action you took and in what order.
        </li>
        <li>
          <strong>Expected and actual result:</strong> what you expected to happen and what happened, including the
          exact text of any error message.
        </li>
        <li>
          <strong>Screenshot or screen recording</strong> of the Redline panel or form.
        </li>
        <li>
          <strong>Browser and language</strong> you use Confluence in.
        </li>
      </ul>
      <p className="note">
        Please don&apos;t send confidential page content. If the problem depends on specific text, a short made-up
        example that shows the same behaviour is enough.
      </p>

      <h2>Privacy questions</h2>
      <p>
        See the <Link href="/privacy">privacy policy</Link>, or write to the address above.
      </p>
    </Prose>
  );
}
