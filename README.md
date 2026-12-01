# African Sports Hub

African Sports Hub is a React/Vite static website about African sport. GitHub Pages serves the generated files; the published edition has no API server, database client, login, public profiles, live posts or server-backed voting.

## Local development

Install with the repository's pinned pnpm version, then run `pnpm dev`. Build the static site with `pnpm build`, or validate it with `pnpm check` and `pnpm test`. `pnpm start` previews a completed Vite build.

## GitHub Pages

The Actions workflow in `.github/workflows/deploy-pages.yml` builds and deploys the site from `main`. In the GitHub repository, choose **Settings → Pages → Build and deployment → GitHub Actions**. The workflow uses `actions/configure-pages` to set the Vite base path for project pages as well as user/organization pages, writes a `404.html` fallback for nested client-side routes, and publishes only `dist/public`.

GitHub Free requires a public source repository for Pages. A public repository exposes its tracked source and Git history, and the published site is public either way. The user has accepted public source; connecting the specific repository still requires the GitHub owner's confirmation through the supported transfer flow.

## Static Arena limits

Poll questions can store a visitor's selected option in that browser's local storage. The choice is never sent to a server and does not contribute to shared totals. Discussion prompts are editorial-only; this static edition has no submission, comment, reaction, report or moderation service and collects no account profile details.

## Source cleanup

The unused full-stack server, authentication/OAuth and database scaffold was removed from this repository. This source cleanup does not perform database migrations or delete separately stored records.
