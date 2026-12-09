import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/Prose";
import { apps, getApp } from "@/content/apps";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.filter((app) => app.docs).map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]/docs">) {
  const app = getApp((await params).slug);
  if (!app) return {};
  return pageMetadata({
    title: `Documentation: ${app.name}`,
    description: `How to install and use ${app.name}.`,
    path: `/apps/${app.slug}/docs`,
  });
}

export default async function DocsPage({ params }: PageProps<"/apps/[slug]/docs">) {
  const app = getApp((await params).slug);
  if (!app?.docs) notFound();
  const { default: Docs } = await app.docs();

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-line bg-surface">
        <ol className="mx-auto flex max-w-3xl flex-wrap items-center gap-2 px-4 py-3 text-sm text-muted sm:px-6">
          <li>
            <Link href="/#apps" className="hover:text-fg hover:underline">
              Apps
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/apps/${app.slug}`} className="hover:text-fg hover:underline">
              {app.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-fg">
            Documentation
          </li>
        </ol>
      </nav>
      <Prose>
        <Docs />
      </Prose>
    </>
  );
}
