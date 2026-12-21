import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export type Game = {
  name: string;
  platforms: string;
};

/**
 * Mobile games covered by /games/privacy and /games/terms. To cover a new game,
 * add an entry here and update `gamesLegal.lastUpdated` and `gamesLegal.privacyLastUpdated`.
 * If the game uses other SDKs or collects other data, update the privacy policy text and
 * `gamesLegal.privacyLastUpdated` as well.
 */
export const games: Game[] = [{ name: "Cheese Fit", platforms: "iOS and Android" }];

export const gamesLegal = {
  brand: "Redline",
  operator: "Volodymyr Pavlivskyi",
  operatorStatus: "individual entrepreneur (Ukraine)",
  address: "Keletska St. 98, Vinnytsia 21021, Ukraine",
  email: "support@redline-inc.com",
  /** Date shown on /games/terms. */
  lastUpdated: "December 11, 2026",
  /** Date shown on /games/privacy. */
  privacyLastUpdated: "December 21, 2026",
} as const;

/** The site's page metadata, with the games brand instead of the site name. */
export function gamesPageMetadata(input: { title: string; description: string; path: string }): Metadata {
  const base = pageMetadata({ ...input, title: `${input.title} · ${gamesLegal.brand}`, absoluteTitle: true });
  return {
    ...base,
    applicationName: gamesLegal.brand,
    openGraph: {
      ...base.openGraph,
      siteName: gamesLegal.brand,
      images: [{ url: "/logo/redline-logo-1024.png", width: 1024, height: 1024, alt: "Redline logo" }],
    },
  };
}
