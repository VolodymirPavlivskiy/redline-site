import type { ComponentType } from "react";

/** A content module (TSX or MDX) whose default export renders the page body. */
export type ContentModule = () => Promise<{ default: ComponentType }>;

export type App = {
  /** URL segment: /apps/<slug> and /apps/<slug>/docs. */
  slug: string;
  name: string;
  /** One line, shown on cards and under the product page title. */
  tagline: string;
  /** One or two sentences, shown on the product page and in meta tags. */
  description: string;
  /** The Atlassian product the app works with. */
  product: "Confluence" | "Jira" | "Jira Service Management" | "Bitbucket";
  status: "live" | "coming-soon";
  marketplaceUrl?: string;
  /** YouTube video ID for the demo on the product page. */
  videoId?: string;
  /** Path of the logo under /public. */
  logo: string;
  /** Docs body, rendered at /apps/<slug>/docs. Leave out if the app has no docs yet. */
  docs?: ContentModule;
  /** This app's section of the shared privacy policy at /privacy. */
  privacy?: ContentModule;
  /** Optional "How it works" steps on the product page. */
  steps?: { title: string; text: string }[];
};

export const apps: App[] = [
  {
    slug: "redline-confluence",
    name: "Redline – Suggested Edits for Confluence",
    tagline: "Suggest edits on Confluence pages without editing them directly.",
    description:
      "Suggest edits on Confluence pages without editing them directly. Page editors review each suggestion and accept, reject or revert it.",
    product: "Confluence",
    status: "live",
    marketplaceUrl: "https://marketplace.atlassian.com/apps/2701447576",
    videoId: "3Fm-Czqsj-E",
    logo: "/logo/redline-logo.svg",
    docs: () => import("./docs/redline-confluence"),
    privacy: () => import("./privacy/redline-confluence"),
    steps: [
      {
        title: "Suggest",
        text: "Anyone who can read and comment on a page selects text and chooses Suggest edit. Redline adds an inline comment; the page itself does not change.",
      },
      {
        title: "Review",
        text: "People who can edit the page see every suggestion in the Redline panel in the page byline, or across the site in Redline reviews.",
      },
      {
        title: "Accept",
        text: "Accept applies the change to the page as a new page version, made in the reviewer's name. Suggestions can also be rejected, and accepted changes reverted.",
      },
    ],
  },
];

export function getApp(slug: string): App | undefined {
  return apps.find((app) => app.slug === slug);
}
