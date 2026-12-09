import Link from "next/link";
import { Prose } from "@/components/Prose";
import { apps } from "@/content/apps";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "What Redline Inc apps store, where they store it and who can see it.",
  path: "/privacy",
});

export default async function PrivacyPage() {
  const sections = await Promise.all(
    apps
      .filter((app) => app.privacy)
      .map(async (app) => ({ app, Policy: (await app.privacy!()).default })),
  );

  return (
    <Prose>
      <h1>Privacy policy</h1>
      <p>This page holds the privacy policy for each Redline Inc app:</p>
      <ul>
        {sections.map(({ app }) => (
          <li key={app.slug}>
            <Link href={`#${app.slug}`}>{app.name}</Link>
          </li>
        ))}
      </ul>
      {sections.map(({ app, Policy }) => (
        <section key={app.slug} aria-labelledby={app.slug} className="prose-doc">
          <h2 id={app.slug}>{app.name}</h2>
          <Policy />
        </section>
      ))}
    </Prose>
  );
}
