# African Sports Hub — Implementation Plan

## Product and hosting approach

Build African Sports Hub as an editorial website with a static React/Vite frontend and GitHub Pages hosting through GitHub Actions. The published artifact is `dist/public` and contains only HTML, JavaScript, CSS, image assets, route metadata and the 404 fallback. GitHub Pages does not execute an Express/tRPC server and has no shared application database. This final deployment must not call or bundle Manus APIs, authentication, OAuth or database services.

The user selected “GitHub Pages only (static site; remove/disable backend features).” Therefore the public site has no sign-in/registration, account or public-profile view, personal-data collection, or live user discussion service. The Arena keeps the expanded questions and editorial discussion topics. A visitor may save one option per question to this browser's local storage; clearly state that the choice is not sent to a server, shared with others, counted as a community poll or shown as a public percentage. Discussion prompts are read-only editorial content; the Pages edition does not accept or publish visitor posts, comments, reactions or reports. Do not imply live discussion or moderation.

Use the existing typed `shared/content.ts` for sports, athletes, stories, events, country profiles, poll questions and prompt cards. Preserve source citations for athlete achievements and dated event summaries. Clearly label sample newsroom material. Include the three user-requested basketball profiles: Madina Okot (state the first-round Kenyan WNBA Draft milestone precisely and cite FIBA), and Nigerian-American WNBA athletes Nneka Ogwumike and Arike Ogunbowale. No unverified personal data is collected.

The user expressly authorized republication of the sourced athlete photographs. Retain the photo credits. The site's 31 images are mirrored into `client/public/images`, and all image references use local site assets, never Manus object-storage URLs.

## Design

- **Design movement:** contemporary African sports editorial: the energy and contrast of an illuminated athletics arena shaped into a restrained magazine layout.
- **Core principles:** expansive continent-wide coverage; credible editorial hierarchy; bold but controlled sport photography; respectful, privacy-first public information.
- **Color philosophy:** deep navy conveys focus and trust; warm ivory/light grey creates an editorial reading surface; amber signals motion, recognition and key actions. Use small, intentional Pan-African color cues without turning flags or motifs into decoration.
- **Layout paradigm:** a dark masthead and image-led hero open into a light, long-form editorial surface. Alternate lead stories with offset feature rows, horizontal sport/category rails and a contrasting dark Arena module. Use asymmetry and generous margins rather than a repetitive center-aligned card grid.
- **Signature elements:** a compact gold scoreline/track-stripe divider; small uppercase editorial labels with a short amber rule; country flags as precise directory markers.
- **Interaction philosophy:** keyboard-usable navigation, local search, content filters and browser-local poll selection; disclose interaction limits and avoid fake shared results.
- **Animation:** restrained 160–220 ms color/underline and image-crop transitions; no autoplay or motion that obscures reading. Honor reduced-motion preferences.
- **Typography system:** Fraunces for high-contrast feature headlines and DM Sans for navigation, metadata and interface. Use a clear display/section/card/body/eyebrow hierarchy and tabular figures for dates.
- **Brand essence:** a place to discover the athletes, disciplines and sporting stories shaping a continent; **confident, inclusive, energetic**.
- **Brand voice:** specific, proud and welcoming, never boastful. Examples: “Beyond the headline sport. Across the whole continent.” and “One continent. Countless sports.”
- **Wordmark & logo:** an “ASH” editorial wordmark with a compact amber track/stride mark and restrained Pan-African color ticks; keep the favicon icon legible and the wordmark as real text.
- **Signature brand color:** track amber `#E5AA3B`.

## Project structure and page behavior

- `client/src/App.tsx` — public Wouter routes, metadata and normalized GitHub Pages base path.
- `client/src/components/` — image-aware editorial cards, responsive masthead/footer and shared controls.
- `client/src/pages/` — static home page, sports/athlete/country/news/events directories and details, browser-local poll experience, editorial prompt cards and About page.
- `client/src/lib/assets.ts` — prefix public images with Vite's `BASE_URL` for user/organization Pages and project Pages paths.
- `client/public/images/` — Vercel-independent static image copies of generated sports/editorial art and athlete portraits.
- `client/public/manus-routes.json` — static page route manifest; separate from `404.html` fallback.
- `shared/content.ts` — static, source-attributed site content for 13 disciplines, 17 athlete profiles, nine representative country profiles, events, poll questions and discussion prompts.
- `.github/workflows/deploy-pages.yml` — frozen-lockfile static build, base-path setup, upload and Pages deployment.
- `vite.config.ts` and `package.json` — Vite-only static development/build/preview scripts; no production server bundle.
- Legacy `server/` and `drizzle/` files may remain in the Manus project source for historical/Preview compatibility, but are not included in the Pages artifact or invoked by the Pages build. The static client has no imports or requests to them. The earlier GitHub Pages request does not authorize migrating or deleting the legacy Manus account row.

## Static build and routing

`pnpm dev` serves the React/Vite client for Preview. `pnpm build` is a front-end-only Vite build. GitHub Actions obtains the official `base_path` using `actions/configure-pages`, sets `STATIC_PAGES_BUILD=1` and passes `GITHUB_PAGES_BASE_PATH` to Vite. Vite writes base-prefixed scripts/styles; Wouter handles the identical path; local asset URLs and the favicon use that base. Copy the built entry point to `404.html` for direct client-side routes, add `.nojekyll`, upload `dist/public`, then deploy with the official Pages artifact/deploy actions.

GitHub Pages requires a GitHub repository and account authorization. On GitHub Free the source repository must be public to use Pages. Even under a paid plan that permits a private source repository, the hosted Pages website is public. Do not create/switch the canonical GitHub repository, make source public or enable publishing until the user confirms repository visibility and authorizes GitHub account access. No prior Manus database or account data is migrated.
