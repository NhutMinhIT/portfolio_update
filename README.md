# nhutminhit.io.vn

Personal portfolio of Nguyễn Nhựt Minh — a bilingual (English / Vietnamese), fully static one-page site.

Live: <https://nhutminhit.io.vn> · Vietnamese: <https://nhutminhit.io.vn/vi>

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` tokens in `app/globals.css`, light/dark via `data-theme`)
- No database, no CMS — all content lives in typed TypeScript files
- Docker (standalone output) for self-hosting

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # eslint
npm test        # vitest: content checks in tests/
npm run build   # production build (also type-checks)
npm start       # serve the production build
```

## Project structure

```
app/
├── (en)/                 # English root layout + "/" page + OG image
├── (vi)/vi/              # Vietnamese root layout + "/vi" page + OG image
├── components/           # Section components (hero, about, experience, …)
├── data/
│   ├── content.ts        # Content types + { en, vi } registry
│   ├── content.en.ts     # All English copy
│   ├── content.vi.ts     # All Vietnamese copy
│   └── shared.ts         # Language-neutral data: profile, skills, certifications
├── lib/
│   ├── fonts.ts          # Geist / Geist Mono (next/font)
│   ├── theme.ts          # Brand colours for OG images / manifest
│   ├── site-metadata.ts  # <head> metadata builder (title, OG, hreflang, robots)
│   └── og-image.tsx      # Social card renderer (next/og)
├── global-not-found.tsx  # Styled 404 (experimental `globalNotFound`)
├── manifest.ts · robots.ts · sitemap.ts
└── globals.css
public/
├── avatar.png            # Nav avatar (128px)
├── nguyennhutminh.jpg    # Hero portrait (next/image) + JSON-LD image
├── nguyennhutminh-og.jpg # 512px portrait embedded in the OG image
├── CV_*.pdf              # "Download CV" target
└── logo-*.png            # Footer venture logos
```

Each language is its own route with its own root layout so the statically rendered HTML has the correct `<html lang>`. Because there are two root layouts, the 404 page uses `global-not-found.tsx` (enabled in `next.config.ts`).

## Editing content

| What | Where |
| --- | --- |
| Name, contact, socials, CV path, employer, city | `app/data/shared.ts` → `profile` |
| Skill groups, certifications (JSON-LD only) | `app/data/shared.ts` |
| Headline, summary, experience, projects, awards, UI labels | `app/data/content.en.ts` **and** `app/data/content.vi.ts` |
| SEO keywords | `app/lib/site-metadata.ts` |
| Colours, fonts | `app/globals.css` (`@theme`) — mirror colour changes in `app/lib/theme.ts` |

Both content files implement the same `Content` type from `app/data/content.ts`, so a missing field fails `yarn build`. Keep the two languages in sync: projects are matched to roles by `project.org === experience.company`.

After changing content, bump `contentUpdatedAt` in `app/data/shared.ts` (feeds the sitemap `<lastmod>` and JSON-LD `dateModified`).

To replace the portrait, overwrite `public/nguyennhutminh.jpg` (1280×1280) and regenerate the OG copy:

```bash
sips -s format jpeg -s formatOptions 85 -Z 512 public/nguyennhutminh.jpg --out public/nguyennhutminh-og.jpg
```

## SEO

- Per-language `<title>`, description, Open Graph, Twitter card, canonical + `hreflang` alternates
- OG images generated at build time (`opengraph-image.tsx` per language)
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`
- `ProfilePage` → `Person` JSON-LD in `app/components/root-shell.tsx`

## Docker

`next.config.ts` sets `output: "standalone"`, so the image ships only `server.js` and traced dependencies.

```bash
docker compose up --build -d   # http://localhost:5173
```

The container listens on port `5173` (see `docker-compose.yml`).

## Deploy (CI/CD)

`.github/workflows/ci-cd.yml` runs on every push to `main`:

1. **check**: `npm ci`, `npm run lint`, `npm test`, `npm run build` on Node 24.
2. **deploy** (only if check passed): SSH into the server, `git pull --ff-only` in the project folder, `docker compose up -d --build`, an optional health check, then `docker image prune -f`.

Pull requests to `main` run the checks only. A deploy can also be started by hand from the Actions tab (Run workflow).

### Setup, once

1. On the server, the user you deploy as must be able to run Docker (`sudo usermod -aG docker <user>`, then log in again), and the repository must already be cloned there (the folder where you run `git pull` today).
2. Make an SSH key for GitHub Actions and allow it on the server:
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/portfolio_deploy -N "" -C "github-actions-deploy"
   ssh-copy-id -i ~/.ssh/portfolio_deploy.pub -p <port> <user>@<server>
   ```
3. Make a fine-grained personal access token for `git pull` (GitHub no longer accepts the account password for git): <https://github.com/settings/personal-access-tokens/new>, repository access *Only select repositories → portfolio_update*, permission *Contents: Read-only*.
4. `cp .env.example .env` and fill it in. `.env` is git-ignored and kept out of the Docker image.
5. `npm run deploy:check`: logs in with that key and checks the folder, `git` access with the token, and Docker. It changes nothing.
6. `npm run deploy:secrets`: copies `.env` into the repository's Actions settings with the GitHub CLI (`brew install gh`, `gh auth login`). `SSH_HOST`, the SSH key, the server's host key and `GIT_PULL_TOKEN` become secrets; the other settings become variables. Run it again whenever `.env` changes.

| Setting | Where it ends up | Meaning |
| --- | --- | --- |
| `SSH_HOST` | secret | server IP or domain |
| `SSH_PORT` | variable | SSH port, default `22` |
| `SSH_USER` | variable | the user that owns the project folder and can run Docker |
| `SSH_PRIVATE_KEY_FILE` | secret `SSH_PRIVATE_KEY` | private key file on your machine |
| *(read from the server)* | secret `SSH_KNOWN_HOSTS` | the server's host key, so Actions refuses a server that changed |
| `APP_DIR` | variable | the clone on the server |
| `DEPLOY_BRANCH` | variable | branch to pull, default `main` |
| `GIT_PULL_USERNAME`, `GIT_PULL_TOKEN` | variable, secret | GitHub credentials for `git pull` |
| `HEALTHCHECK_URL` | variable | optional; must answer within 60 s after the restart |
| `DOCKER_PRUNE` | variable | `true` deletes dangling images after a deploy |

The token reaches the server on the SSH connection's input and lives only in the deploy's environment: it is not written to `.git/config` or to a credentials file. `npm run deploy:manual` runs the same deploy from your machine, skipping the checks.
