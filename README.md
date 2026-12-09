# redline-inc.com

The Redline Inc website: the home page, a page for each app, app docs, and the shared support and privacy pages. It is built with Next.js (App Router), TypeScript and Tailwind CSS, exported as static HTML and served by GitHub Pages at <https://redline-inc.com>.

## Develop

```sh
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export to out/
npm run serve    # serve out/ locally
```

## Structure

```
src/
  app/                        routes (App Router)
    page.tsx                  /            home page with the app grid
    apps/[slug]/page.tsx      /apps/<slug> product page
    apps/[slug]/docs/page.tsx /apps/<slug>/docs
    privacy/page.tsx          /privacy     shared privacy policy, one section per app
    support/page.tsx          /support     shared support page
    not-found.tsx             404.html
    sitemap.ts, robots.ts     sitemap.xml, robots.txt
  components/                 Header, Footer, AppCard, Prose
  content/
    apps.ts                   the list of apps, which drives the pages above
    docs/<slug>.tsx           docs body for each app
    privacy/<slug>.tsx        privacy policy section for each app
  lib/site.ts                 site constants and the per-page metadata helper
public/                       copied as is into out/
  CNAME, .nojekyll
  docs.html                   redirect from the old docs URL
  logo/, img/
scripts/postbuild.mjs         adds folder index.html fallbacks (see below)
```

## URLs that must keep working

The Atlassian Marketplace listing and the Redline app link to these:

| URL | Served by |
| --- | --- |
| `/`, `/index.html` | `src/app/page.tsx` |
| `/privacy.html` | `src/app/privacy/page.tsx` (exported as `privacy.html`) |
| `/support.html` | `src/app/support/page.tsx` (exported as `support.html`) |
| `/docs.html` | `public/docs.html`, which redirects to `/apps/redline-confluence/docs`. Do not add a `/docs` route. |
| `/logo/redline-logo.svg`, `/logo/redline-logo-1024.png` | `public/logo/` |

`trailingSlash: false` makes `/privacy` export as `privacy.html`. Next.js also writes a folder with the same name (`privacy/`) for its prefetch data. `scripts/postbuild.mjs` copies each page into that folder as `index.html`, so `/privacy` works whether the host looks for `privacy.html` or `privacy/index.html` first.

## How to add a new app

1. Add an entry to the `apps` array in [`src/content/apps.ts`](src/content/apps.ts):

   ```ts
   {
     slug: "my-app-jira",                 // URL: /apps/my-app-jira
     name: "My App for Jira",
     tagline: "One line for the card.",
     description: "One or two sentences for the product page and meta tags.",
     product: "Jira",
     status: "coming-soon",               // or "live"
     marketplaceUrl: "https://marketplace.atlassian.com/apps/…", // optional
     videoId: "YouTube video ID",         // optional
     logo: "/logo/my-app.svg",            // file in public/
     docs: () => import("./docs/my-app-jira"),       // optional
     privacy: () => import("./privacy/my-app-jira"), // optional
     steps: [{ title: "…", text: "…" }],  // optional "How it works"
   },
   ```

2. Create the docs file `src/content/docs/my-app-jira.tsx`, with a default export that renders the docs body:

   ```tsx
   export default function MyAppDocs() {
     return (
       <>
         <h1>How to use My App</h1>
         <p>…</p>
         <h2 id="some-section">…</h2>
       </>
     );
   }
   ```

   Plain HTML elements are styled by the `.prose-doc` class in `globals.css`.

3. Before the app goes live, add its privacy section in `src/content/privacy/my-app-jira.tsx` in the same way (start at `h3`, because the page renders the app name as `h2`), and check that the support page's wording covers the new app.

The home page grid, the footer, the product page, the docs page, the privacy page and `sitemap.xml` all pick up the new entry. You don't need to change any routes.

## Deploy

`.github/workflows/deploy.yml` builds the site and deploys `out/` to GitHub Pages on every push to `main`. In the repository settings, **Pages → Build and deployment → Source** must be set to **GitHub Actions**.
