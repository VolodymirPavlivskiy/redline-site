import Image from "next/image";
import Link from "next/link";
import type { App } from "@/content/apps";

export function StatusBadge({ status }: { status: App["status"] }) {
  return status === "live" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accept/15 px-2.5 py-0.5 text-xs font-medium text-fg">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accept" />
      Live
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-muted ring-1 ring-line">
      Coming soon
    </span>
  );
}

export function AppCard({ app }: { app: App }) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-line bg-bg p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <Image src={app.logo} alt="" width={48} height={48} className="rounded-xl" />
        <StatusBadge status={app.status} />
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted">For {app.product} Cloud</p>
      <h3 className="mt-1 text-lg font-semibold leading-snug">
        <Link href={`/apps/${app.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {app.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-muted">{app.tagline}</p>
      <p aria-hidden="true" className="mt-5 text-sm font-medium text-link">
        Learn more →
      </p>
    </article>
  );
}
