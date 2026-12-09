import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const description =
  "Redline Inc builds focused apps for Atlassian Cloud on Forge. Your content stays in Atlassian.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description,
  applicationName: site.name,
  icons: {
    icon: [
      { url: "/logo/redline-logo.svg", type: "image/svg+xml" },
      { url: "/logo/redline-logo-144.png", type: "image/png", sizes: "144x144" },
    ],
    apple: "/logo/redline-logo-288.png",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/",
    title: site.name,
    description,
    images: [{ url: site.ogImage, width: 1024, height: 1024, alt: "Redline Inc logo" }],
  },
  twitter: { card: "summary", title: site.name, description, images: [site.ogImage] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1626" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
