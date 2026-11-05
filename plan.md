# African Sports Hub — Implementation Plan

## Product approach

Build a responsive, editorial-style African sports publication and community destination in the initialized React + Vite frontend, Express/tRPC server, Drizzle ORM and managed MySQL database. Keep the public discovery experience open and readable without sign-in. Use the starter's real Manus OAuth flow for account access; gate discussion creation, comments and profile features in both the interface and protected server procedures. Public users can browse discussions and vote in polls. Persist votes, posts, comments, reactions and reports in the selected managed database. Keep schema changes additive and explicitly migrate before the new APIs depend on them.

The site's directories, article samples, country/sport profiles and illustrative event listings are content-driven and share reusable editorial layouts. Use verified, established athlete achievements with visible source links. Clearly label sample editorial stories and schedules; avoid invented performance numbers, results or records. Poll totals and results are computed from stored votes rather than made-up counters. An anonymous voter identifier supports one vote per poll per browser, while an authenticated identity prevents a second vote after sign-in. Use the server for de-duplication; the client is only a usability layer.

Before external publication, verify the reuse rights and any license/attribution requirements for each externally sourced athlete portrait. A visible credit or source link by itself does not establish permission to republish. Keep publication disabled until that review is complete.

## Design

- **Design movement:** contemporary African sports editorial: the energy and contrast of an illuminated athletics arena, shaped into a restrained magazine layout.
- **Core principles:** expansive continent-wide coverage; credible editorial hierarchy; bold but controlled sport photography; open participation with respectful boundaries.
- **Color philosophy:** deep navy conveys focus and trust; warm ivory/light grey creates an editorial reading surface; amber signals motion, recognition and key actions. Use small, intentional Pan-African color cues without turning flags or motifs into decoration.
- **Layout paradigm:** a dark masthead and image-led hero open into a light, long-form editorial surface. Alternate a lead story with offset two-column feature rows, horizontal sport/category rails, and a contrasting dark Arena module. Use asymmetry and generous margins rather than a repetitive center-aligned card grid.
- **Signature elements:** a compact gold scoreline/track-stripe divider; small uppercase editorial labels with a short amber rule; country flags as precise directory markers.
- **Interaction philosophy:** navigation, search, category filters, vote results, discussion filters, reactions and forms should be obvious, keyboard usable and immediately responsive. Visitors can explore and vote without signing in; account-gated actions explain the sign-in need instead of silently failing.
- **Animation:** restrained 160–220 ms color/underline and image-crop transitions; no autoplay, parallax dependency or motion that obscures reading. Honor reduced-motion preferences.
- **Typography system:** a high-contrast editorial serif for feature headlines (Fraunces) paired with a clean, compact sans serif for navigation, metadata and interface (DM Sans). Establish a clear large-display / section-heading / card-title / body / eyebrow hierarchy; use tabular figures for poll percentages and dates.
- **Brand essence:** the place to discover the athletes, disciplines and sporting conversations shaping a continent; **confident, inclusive, energetic**.
- **Brand voice:** specific, proud and welcoming, never boastful. Example lines: “Beyond the headline sport. Across the whole continent.” and “Your vote. Your view. The conversation is open.”
- **Wordmark & logo:** build an “ASH” editorial wordmark with a compact amber track/stride mark and restrained Pan-African color ticks; keep the icon legible at favicon size and the wordmark as real text.
- **Signature brand color:** track amber `#E5AA3B`.

## Application and route structure

Use Wouter routes in `client/src/App.tsx`, with common masthead/footer and reusable page templates. Public pages: `/`, `/news`, `/news/:slug`, `/sports`, `/sports/:slug`, `/athletes`, `/athletes/:slug`, `/countries`, `/countries/:slug`, `/events`, `/arena`, `/about`, `/search` and `/profile`; `/404` remains the starter's not-found route but is not in the route manifest. Navigation links cover Home, News, Sports, Athletes, Countries, Events, The Arena and About Us. Add a static `/manus-routes.json` manifest before starting the web server and keep it in sync with implemented routes. Provide search and filters across editorial and directory content; use natural-language page labels and meaningful empty/error states.

`client/src/components/` will hold the shared masthead, footer, responsive navigation and editorial components; `shared/content.ts` will hold typed content for 13 sport pages, 14 sourced athlete profiles, nine country profiles, events and both sample and source-linked stories. `client/src/pages/` will hold page-level directory, detail, Arena, profile and about views. `client/src/lib/` keeps tRPC client helpers. `client/src/index.css` contains the tokenized palette, Fraunces/DM Sans typography and responsive editorial styles. Use supplied `lucide-react` icons and existing UI dependencies; avoid adding packages unless necessary.

The backend keeps the existing OAuth registration, auth context and public/protected tRPC procedures. Extend `drizzle/schema.ts` and `server/db.ts` with poll votes, discussion threads, comments, reactions and reports. Enforce unique votes and reactions in MySQL, check poll state on the server, limit input lengths, and scope owner/moderator actions by the existing user role. Public procedures list active polls/discussions and accept one anonymous-or-authenticated vote per poll; protected procedures create discussions, comments, reactions and reports and expose the signed-in user's profile data. Keep admin moderation appropriately restricted. Produce and commit an additive Drizzle migration. No destructive DDL or fabricated seed counters. Keep the sample editorial content independent of database state so the demo pages work even if the data service is unavailable.

## Build and serving

Preserve the initialized `web-db-user` React/Express/tRPC/Drizzle stack, dependencies and existing auth. Run the current `pnpm dev` service on the already configured port 3000. Keep all browser-facing API/image links relative or use returned managed-storage paths. Generate the hero and sport editorial artwork before coding and store it in project storage; obtain accurate photographs for named athletes rather than generating lookalikes. Update page metadata/title and the project logo metadata before checkpointing. Existing server/database capabilities support real account identity and persistent community interaction; no Redis, Stripe or external live-sports feed is part of this brief.
