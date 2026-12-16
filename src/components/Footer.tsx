import Link from "next/link";
import { apps } from "@/content/apps";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-navy mt-auto bg-navy text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-semibold text-white">{site.name}</p>
          <p className="mt-2 text-sm">
            <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-white">
              {site.email}
            </a>
          </p>
        </div>
        <nav aria-label="Apps">
          <p className="text-sm font-semibold text-white">Apps</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {apps.map((app) => (
              <li key={app.slug}>
                <Link href={`/apps/${app.slug}`} className="hover:text-white hover:underline">
                  {app.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="text-sm font-semibold text-white">Help and legal</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li>
              <Link href="/support" className="hover:text-white hover:underline">
                Support
              </Link>
            </li>
            <li>
              <Link href="/how-to-suggest-edits-in-confluence-cloud" className="hover:text-white hover:underline">
                Suggesting edits in Confluence
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white hover:underline">
                Privacy policy
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-slate-300 sm:px-6">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
