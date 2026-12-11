# Denis Nesterov — Portfolio

Static portfolio built with Astro, TypeScript and Tailwind CSS. No server runtime, no database.

## Commands

| Command        | What it does                                   |
| -------------- | ---------------------------------------------- |
| `pnpm install` | Install dependencies                           |
| `pnpm dev`     | Dev server at http://localhost:4321            |
| `pnpm build`   | Production build into `dist/`                  |
| `pnpm preview` | Serve the production build locally             |
| `pnpm check`   | Type-check (`astro check`)                     |
| `pnpm lint`    | ESLint                                         |

## Where content lives

- `src/data/` — personal info, contacts, services, process, about, technologies
- `src/i18n/en.ts`, `src/i18n/ru.ts` — interface strings (English at `/`, Russian at `/ru/`)
- `src/content/project-translations/ru/*.mdx` — Russian text for each project (structure comes from the English file)
- `src/data/contacts.ts` — contacts and the Web3Forms key for the request form
- `src/content/projects/en/*.mdx` — one file per project (frontmatter + case study text).
  Adding a file creates the case page, the card/index row and the sitemap entry.
  Set `building:` to show a project in "Currently Building".
- Screenshots: put images in `src/assets/projects/<slug>/` and reference them as `cover` / `gallery`.
  Until then a placeholder illustration (`visual:`) is rendered.

Search for `TODO` to find placeholder content.

## Deploy

The site is served as static files by Nginx on the vzakone droplet, next to vzakone.com
(which is not touched). Domain DNS is on Cloudflare (A records → droplet, "DNS only").

- `deploy/setup-server.sh` — one-time server setup (web root, Let's Encrypt certificate, Nginx config).
  Already done; run again only on a new server: `sudo bash setup-server.sh`.
- `deploy/nginx/denisnesterov.com.conf` — the Nginx site config (HTTPS, www → apex, caching, headers).
- `deploy/deploy.sh` — build and publish: `bash deploy/deploy.sh` (needs `ssh vzakone` to work).
