# African Sports Hub

African Sports Hub is a React/Vite static website about African sport. GitHub Pages serves the generated files; this published edition has no API server, database, login, profiles, live posts or server-backed voting.

## Local development

Install with the repository's pinned pnpm version, then run `pnpm dev`. Build the static site with `pnpm build`, or run the validation commands `pnpm check` and `pnpm test`. `pnpm start` previews a completed Vite build.

## GitHub Pages

The Actions workflow in `.github/workflows/deploy-pages.yml` builds and deploys the site from `main`. In the GitHub repository, choose **Settings → Pages → Build and deployment → GitHub Actions**. The workflow uses `actions/configure-pages` to set the Vite base path for project pages as well as user/organization pages, writes a `404.html` fallback for nested client-side routes, and publishes only `dist/public`.

For GitHub Free, the source repository must be public. Regardless of repository visibility, the published GitHub Pages site is publicly accessible. Confirm repository visibility before connecting or publishing it.

## Static Arena limits

Poll questions can store a visitor's selected option in that browser's local storage. The choice is never sent to a server and does not contribute to shared totals. Discussion prompts are editorial-only; this static edition has no submission, comment, reaction, report or moderation service and collects no account profile details.
