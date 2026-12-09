import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/AppCard";
import { apps, getApp } from "@/content/apps";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">) {
  const app = getApp((await params).slug);
  if (!app) return {};
  return pageMetadata({ title: app.name, description: app.description, path: `/apps/${app.slug}` });
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const app = getApp((await params).slug);
  if (!app) notFound();

  const links = [
    app.docs && { href: `/apps/${app.slug}/docs`, title: "Documentation", text: "How to install and use the app." },
    { href: "/support", title: "Support", text: "Contact us and report a problem." },
    { href: `/privacy#${app.slug}`, title: "Privacy", text: "What the app stores and who can see it." },
  ].filter((l): l is { href: string; title: string; text: string } => Boolean(l));

  return (
    <>
      <section className="on-navy bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="flex items-center gap-4">
            <Image src={app.logo} alt="" width={64} height={64} priority className="rounded-2xl ring-1 ring-white/20" />
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-200">
              <span>For {app.product} Cloud</span>
              <span aria-hidden="true">·</span>
              <span className="[&>span]:bg-white/10 [&>span]:text-white">
                <StatusBadge status={app.status} />
              </span>
            </div>
          </div>
          <h1 className="mt-8 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{app.name}</h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-200">{app.description}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {app.marketplaceUrl && (
              <a
                href={app.marketplaceUrl}
                className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-navy shadow-sm transition hover:bg-slate-100"
              >
                Get it on the Atlassian Marketplace
              </a>
            )}
            {app.docs && (
              <Link
                href={`/apps/${app.slug}/docs`}
                className="inline-flex items-center rounded-lg px-5 py-3 font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10"
              >
                Read the docs
              </Link>
            )}
          </div>
        </div>
      </section>

      {app.steps && app.steps.length > 0 && (
        <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 id="how-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            How it works
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {app.steps.map((step, i) => (
              <li key={step.title} className="relative rounded-2xl border border-line bg-bg p-6">
                <span
                  aria-hidden="true"
                  className={`flex size-9 items-center justify-center rounded-full text-sm font-bold text-white ${
                    i === app.steps!.length - 1 ? "bg-accept-deep" : i === 0 ? "bg-strike-deep" : "bg-navy"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {app.videoId && (
        <section aria-labelledby="demo-heading" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 id="demo-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
              See it in action
            </h2>
            <div className="mt-8 aspect-video overflow-hidden rounded-2xl border border-line bg-navy shadow-sm">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${app.videoId}`}
                title={`${app.name}: demo video`}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="size-full"
              />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="resources-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 id="resources-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
          Resources
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {app.marketplaceUrl && (
            <li>
              <ResourceLink href={app.marketplaceUrl} title="Atlassian Marketplace" text="Install the app on your site." external />
            </li>
          )}
          {links.map((l) => (
            <li key={l.href}>
              <ResourceLink {...l} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function ResourceLink({ href, title, text, external }: { href: string; title: string; text: string; external?: boolean }) {
  const className = "block h-full rounded-xl border border-line p-5 transition hover:border-fg/30 hover:bg-surface";
  const body = (
    <>
      <span className="font-semibold">
        {title} <span aria-hidden="true">{external ? "↗" : "→"}</span>
      </span>
      <span className="mt-1 block text-sm text-muted">{text}</span>
    </>
  );
  return external ? (
    <a href={href} className={className}>
      {body}
    </a>
  ) : (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}
