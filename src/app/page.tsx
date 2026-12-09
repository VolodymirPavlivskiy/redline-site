import { AppCard } from "@/components/AppCard";
import { apps } from "@/content/apps";
import { pageMetadata, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Redline Inc · Focused apps for Atlassian Cloud",
  absoluteTitle: true,
  description:
    "Redline Inc builds focused apps for Atlassian Cloud on Forge. Your content stays in Atlassian.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <section className="on-navy relative overflow-hidden bg-navy text-white">
        <BarsDecoration />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-medium uppercase tracking-widest text-slate-300">Apps for Atlassian Cloud</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Focused apps for Atlassian Cloud.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-200">
            We build focused apps for Atlassian Cloud on Forge, Atlassian&apos;s own app platform. Your content
            stays in Atlassian.
          </p>
          <a
            href="#apps"
            className="mt-10 inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-navy shadow-sm transition hover:bg-slate-100"
          >
            See our apps
          </a>
        </div>
      </section>

      <section id="apps" aria-labelledby="apps-heading" className="scroll-mt-16 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 id="apps-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Apps
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <li key={app.slug} className="flex">
              <AppCard app={app} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contact-heading" className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 id="contact-heading" className="text-xl font-semibold">
            Contact
          </h2>
          <p className="mt-2 text-muted">
            Questions about our apps? Write to{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-link underline underline-offset-2">
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

/** The logo's three bars, large and faint, as hero decoration. */
function BarsDecoration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 512 512"
      className="pointer-events-none absolute -right-24 top-1/2 hidden w-[560px] -translate-y-1/2 opacity-20 md:block"
    >
      <rect x="108" y="140" width="296" height="34" rx="17" fill="#fff" opacity="0.9" />
      <rect x="108" y="239" width="140" height="34" rx="17" fill="#fff" opacity="0.4" />
      <rect x="98" y="248" width="160" height="16" rx="8" fill="#E5484D" />
      <rect x="276" y="239" width="128" height="34" rx="17" fill="#30A46C" />
      <rect x="108" y="338" width="230" height="34" rx="17" fill="#fff" opacity="0.9" />
    </svg>
  );
}
