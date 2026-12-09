import type { Metadata } from "next";

export const site = {
  name: "Redline Inc",
  url: "https://redline-inc.com",
  email: "support@redline-inc.com",
  ogImage: "/logo/redline-logo-1024.png",
  logo: "/logo/redline-logo.svg",
} as const;

type PageMetaInput = {
  /** Page title without the " · Redline Inc" suffix. */
  title: string;
  description: string;
  /** Path starting with "/", used for the canonical URL. */
  path: string;
  /** Use the title as is, without the template suffix. */
  absoluteTitle?: boolean;
};

/**
 * Per-page metadata: title, description, canonical URL, Open Graph and
 * Twitter. Open Graph and Twitter objects replace the parent's ones rather
 * than merging, so every page sets them in full here.
 */
export function pageMetadata({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  const image = { url: site.ogImage, width: 1024, height: 1024, alt: "Redline Inc logo" };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: [site.ogImage],
    },
  };
}
