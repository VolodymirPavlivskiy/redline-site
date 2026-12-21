import Link from "next/link";
import { Prose } from "@/components/Prose";
import { apps } from "@/content/apps";
import { games, gamesLegal } from "@/content/games";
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

      <h2 id="games">Mobile games</h2>
      <p>Support for Redline mobile games:</p>
      <ul>
        {games.map((game) => (
          <li key={game.name}>
            {game.name} ({game.platforms})
          </li>
        ))}
      </ul>
      <p>
        Email: <a href={`mailto:${gamesLegal.email}`}>{gamesLegal.email}</a>. Please tell us the game, whether you play on
        iOS or Android, and your device model.
      </p>
      <p>
        See also the <Link href="/games/privacy">Privacy Policy</Link> and{" "}
        <Link href="/games/terms">Terms of Service</Link> for mobile games.
      </p>

      <h3>How do I restore my “Remove ads” purchase?</h3>
      <ul>
        <li>
          <strong>On iOS:</strong> in the game, open <strong>Settings → Restore purchases</strong>. Make sure you&apos;re
          signed in with the same Apple Account you used to buy it.
        </li>
        <li>
          <strong>On Android:</strong> the purchase is restored automatically through Google Play when the device uses
          the same Google account you used to buy it.
        </li>
      </ul>

      <h3>How do I turn off personalized ads?</h3>
      <ul>
        <li>
          <strong>In the EEA, the United Kingdom and Switzerland:</strong> in the game, open{" "}
          <strong>Settings → Privacy choices</strong> to change your consent.
        </li>
        <li>
          <strong>On iOS, anywhere:</strong> in your device settings, open{" "}
          <strong>Settings → Privacy &amp; Security → Tracking</strong> and turn off tracking for the game.
        </li>
        <li>
          <strong>On Android:</strong> in your device settings, open <strong>Settings → Google → Ads</strong> (on some
          devices, <strong>Settings → Privacy → Ads</strong>) and delete your advertising ID.
        </li>
      </ul>
      <p>
        You&apos;ll still see ads, but they won&apos;t be personalized. Details are in{" "}
        <Link href="/games/privacy#ad-choices">Personalized ads and your choices</Link>.
      </p>

      <h3>How do I turn off notifications?</h3>
      <p>
        To stop reminders, open <strong>Settings → Reminders</strong> in the game and turn them off.
      </p>
      <p>
        To turn off all notifications from the game, use your device settings. On iOS, open{" "}
        <strong>Settings → Notifications</strong> and choose the game. On Android, open <strong>Settings → Apps</strong>,
        choose the game and then <strong>Notifications</strong>. Menu names can differ between devices and system
        versions.
      </p>

      <h3>Where is my progress saved?</h3>
      <p>
        On your device. The games have no accounts, so we can&apos;t restore your progress. If you delete the game or
        move to a new device, your progress is kept only if it&apos;s included in your device&apos;s own backup.
      </p>

      <h2>Privacy questions</h2>
      <p>
        See the <Link href="/privacy">privacy policy</Link>, or write to the address above.
      </p>
    </Prose>
  );
}
