import type { MetadataRoute } from "next";
import { apps } from "@/content/apps";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...apps.flatMap((app) => [`/apps/${app.slug}`, ...(app.docs ? [`/apps/${app.slug}/docs`] : [])]),
    "/how-to-suggest-edits-in-confluence-cloud",
    "/support",
    "/privacy",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
