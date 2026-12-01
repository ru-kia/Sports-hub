# African Sports Hub — Delivery TODO

## Brand, layout, navigation and responsive experience
- [x] Build a clean, modern, bold sports-media website with a professional editorial appearance, strong visual hierarchy, high-quality sports photography, attractive cards and image sections, consistent spacing and typography, subtle hover effects and transitions, intuitive navigation, and responsive desktop, tablet and mobile layouts. Use deep navy or charcoal as primary, white and light-grey backgrounds, gold or amber accent, and subtle African-inspired color accents. Avoid clutter, excessive animation and generic template styling. Combine the feel of a credible sports publication with an engaging editorial experience.
- [x] Use African Sports Hub and tagline “One Continent. Countless Sports. One Community.” Include a recognizable website logo and branding. Navigation includes Home, News, Sports, Athletes, Countries, Events, The Arena and About Us, plus search and responsive mobile navigation. Do not show public sign-in or registration controls.

## Homepage discovery and editorial modules
- [x] The home page has a large featured sports image, compelling headline about African sports, short introductory description, and Explore Sports and Explore News buttons.
- [x] Latest Sports News displays clearly marked sample stories and source-linked match summaries as image cards with headlines, categories and publication dates, ordered newest first. The Trending Stories rail is labelled editor-curated and uses source-linked material; it does not claim a fabricated live popularity ranking.
- [x] Featured Athlete shows a recognised African athlete with photograph, country, discipline and notable achievements. Explore Sports uses image-based cards. Upcoming Events shows competitions with date, location and discipline. Country Spotlight features one country and its sporting identity, notable athletes and achievements.
- [x] The Arena Preview presents static sports questions and editorial conversation starters, and accurately explains that activity is not shared. African Sports Spotlight highlights sourced athlete achievements across multiple sports.

## Sports directory and dedicated discipline pages
- [x] Provide a directory covering football, athletics, basketball, netball, rugby, volleyball, handball, swimming, tennis, boxing, cricket, hockey and other sports. Underrepresented sports receive meaningful visibility and the overall site does not focus exclusively on football.
- [x] Every sporting discipline has its own page with a brief introduction, African presence and development, notable African achievements, well-known African athletes, major competitions and related sports news/articles. Use relevant photography and well-organized layouts.

## Recognised athlete directory and profiles
- [x] Feature source-linked profiles of well-known and established African athletes recognised through international competitions, championships or major sporting accomplishments. This is not a general athlete registration or talent-submission directory. Organise profiles by discipline and country and provide a featured-athletes section. Include basketball profiles for Kenyan player Madina Okot and Nigerian-American WNBA players Nneka Ogwumike and Arike Ogunbowale. State Okot's milestone precisely: she was the first Kenyan selected in the WNBA Draft's first round (13th overall in 2026); FIBA reports that two other Kenyans were drafted before her.
- [x] Represent different African countries, sporting disciplines, and both male and female athletes. Each individual athlete profile contains full name, profile photograph, country, sporting discipline, short biography, career highlights, major achievements and notable records/accomplishments. Athlete biographies and achievements are accurate and sourced; do not invent statistics or records.

## Countries directory and country profiles
- [x] Provide a visually attractive African country directory with nine representative sourced profiles. Each profile includes country name and flag, short introduction, popular sporting disciplines, well-known athletes, national sporting achievements, major international performances, related news and country-specific sourced events.

## News and articles
- [x] Provide a sports news section with featured stories, latest news, editor-curated story highlights, analysis and opinion samples, competition updates and athlete achievements. Categories include Football, Athletics, Basketball, Netball, Rugby, Volleyball, Boxing, Handball, Tennis, Other Sports, Women's Sports and International Competitions.
- [x] Each article contains a featured image, headline, short description, author, publication date, category and full story content. Search and category filtering are available. Reliable sources support statistics and historical information; sample/demo editorial content is clearly distinguished from verified facts.

## Events and competitions
- [x] Show upcoming and recently completed sporting events, organised as Upcoming and Completed. Each event displays event/competition name, sport, date, location, participating countries or teams where relevant, competition details and results for completed events. Event schedules and results are sourced; unannounced venues or fixtures are explicitly identified as unconfirmed. Archived international events are visibly labelled as archival references rather than upcoming or recent listings.

## The Arena — static, account-free experience
- [x] The published GitHub Pages site has no login or registration flow, public profile, name/email collection, API calls, server-backed moderation or backend participation features. This implements the user's explicit choice of “GitHub Pages only (static site; remove/disable backend features).”
- [x] Preserve poll questions and options, including the added basketball, women's sport, athletics, media, youth-pathway and continental-competition questions. A visitor may save a selection in this browser only. Explicitly state that choices do not create shared votes, community-wide percentages or total vote counts. Do not present local-storage values as real poll results.
- [x] Show editorial discussion starters with sport categories and category browsing. Clearly label them as static prompts, not live member posts. The published site does not accept or publish user-created discussions, comments, reactions or reports and does not imply live moderation.

## About and content quality
- [x] About Us explains the platform's purpose, values and commitment to representing diverse African sporting talent. Include mission: “To promote and celebrate African sports by providing a platform that recognises sporting achievements, increases visibility for different disciplines and encourages conversations about the future of sports across the continent.” Include vision: “To become a recognised digital destination for discovering, celebrating and engaging with African sports.”
- [x] Use realistic sample content from different African countries and sporting disciplines; include men and women, and meaningful coverage of less-publicised sports. Use reliable sources for statistics and historical information, keep athlete biographies accurate, clearly distinguish sample content from verified facts, and avoid invented statistics, records or achievements.
- [x] Preserve visual consistency, accessibility and ease of navigation. Visitors can discover sporting disciplines, read African sports stories, learn about recognised athletes, explore countries and achievements, and find competition information. The Arena's static poll choices are local to a browser; there are no shared live discussions on this static hosting.
- [x] The user explicitly confirmed permission to republish the sourced athlete portraits. Preserve photo and photographer credits.

## GitHub Pages delivery
- [x] Build only the React/Vite static front end—never invoke or bundle the Express API, database or OAuth service. Use locally copied media files and the repository's pnpm lockfile.
- [x] Remove the unused Express/tRPC/OAuth/MySQL/Drizzle server and migration source, backend client helpers, backend-only dependencies, server tests, Docker container files and stale full-stack template descriptor. This is source cleanup only; it does not migrate or delete separately stored records or change Manus server/database capabilities.
- [x] Configure GitHub Pages base paths and Wouter routes for both project and user-site repositories. Include the Vite asset base, `.nojekyll` and a built `404.html` SPA fallback so nested sport, athlete, country and story URLs load on direct navigation.
- [ ] Connect the user-approved new GitHub repository through the owner-confirmed transfer flow, make the source public as required by GitHub Free, enable Pages with GitHub Actions, and confirm a successful public deployment. The user has accepted public source; the exact target repository and transfer still require owner confirmation. The Pages website itself is public regardless of source visibility.
